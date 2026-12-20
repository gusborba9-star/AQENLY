# Public repository and intellectual-property policy

**Status:** operating policy baseline.

AQENLY is currently maintained in a public GitHub repository. Public visibility is a deliberate operational choice, not permission to publish secrets, learner data, private operational details, or third-party protected content.

## Public exposure rules

Never commit:
- credentials, tokens, API keys, private keys, real connection strings, or production environment files;
- user/learner records, assessment responses, private documents, or exports;
- proprietary prompts or operational configurations whose disclosure creates material risk;
- vulnerability details before responsible remediation;
- third-party content without the rights required for public redistribution.

Use placeholders and synthetic test data.

## Intellectual property

The repository currently has no explicit open-source license. Do not describe the code as open source or imply that third parties have permission to reuse it. Public visibility does not grant a general license to copy, modify, distribute, or commercially exploit repository contents. Obtain legal review before selecting a license or publishing commercially sensitive implementation details.

## Before each public merge

Review:
- changed files and full diff;
- secrets and credential patterns;
- personal/sensitive data;
- source files and third-party assets;
- infrastructure topology and operational identifiers;
- prompt/system-policy leakage;
- issue/PR discussion for sensitive details.

If sensitive data is committed, removing it in a later commit may not remove it from Git history. Treat exposure as an incident: revoke/rotate credentials, assess impact, and follow an appropriate history-remediation process.
