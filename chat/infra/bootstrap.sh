#!/usr/bin/env bash
# One-time AWS setup for the chat. Run it signed in to AWS as an admin and to GitHub with gh:
#   SITE=https://your-site.example chat/infra/bootstrap.sh
# Safe to run again. It prints no account details, and nothing goes live to students.
set -euo pipefail

: "${SITE:?Set SITE to the website address, such as https://your-site.example}"
REPO=${REPO:-bluegreen-concepts/course-companion}
REGION=${AWS_REGION:-us-west-2}
STACK=course-companion-chat
SITE=${SITE%/}

repo_with_ids=$(gh api "repos/$REPO" --jq '"\(.owner.login)@\(.owner.id)/\(.name)@\(.id)"')

# If an earlier run of this script made the provider, keep it in that stack.
provider=$(aws iam list-open-id-connect-providers --output text \
  --query "OpenIDConnectProviderList[?ends_with(Arn, 'oidc-provider/token.actions.githubusercontent.com')].Arn")
ours=$(aws cloudformation describe-stack-resource --region "$REGION" --stack-name "$STACK-setup" \
  --logical-resource-id GitHubProvider --query StackResourceDetail.PhysicalResourceId --output text 2>/dev/null || true)
if [ -n "$ours" ]; then provider=""; fi

echo "Creating the two roles in $REGION..."
aws cloudformation deploy --region "$REGION" --stack-name "$STACK-setup" \
  --template-file "$(dirname "$0")/bootstrap.yaml" \
  --capabilities CAPABILITY_NAMED_IAM --no-fail-on-empty-changeset \
  --parameter-overrides "ChatStack=$STACK" "Repository=$REPO" "RepositoryWithIds=$repo_with_ids" "OidcProviderArn=$provider"

role=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK-setup" \
  --query "Stacks[0].Outputs[?OutputKey=='DeployRoleArn'].OutputValue" --output text)

echo "Saving the settings the deploy workflow reads..."
printf %s "$role" | gh secret set AWS_DEPLOY_ROLE_ARN --repo "$REPO"
gh variable set AWS_REGION --repo "$REPO" --body "$REGION"
gh variable set CHAT_ALLOWED_ORIGINS --repo "$REPO" --body "$SITE"

echo "Starting the first deploy..."
gh workflow run deploy-chat.yml --repo "$REPO" --ref main
echo "Done. Follow it at https://github.com/$REPO/actions/workflows/deploy-chat.yml"
