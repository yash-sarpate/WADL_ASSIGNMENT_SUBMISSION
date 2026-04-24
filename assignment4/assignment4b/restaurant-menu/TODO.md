# AWS Elastic Beanstalk Deployment TODO

## Approved Plan Steps (Updated):
1. [x] Verify local app works (simple static app, package-lock exists)
2. [x] Create Procfile for Beanstalk
3. [x] Create application.zip with project contents (Beanstalk-ready, port 5000)
4. [ ] Check/install AWS CLI and EB CLI 
   - EB CLI: `pip install awsebcli`
   - AWS CLI v2: Download MSI from AWS
5. [ ] `aws configure` (Access Key ID / Secret / us-east-1)
6. [ ] In restaurant-menu/: `eb init -p nodejs restaurant-menu-eb --region us-east-1`
7. [ ] `eb create restaurant-menu-env`
8. [ ] `eb deploy`
9. [ ] `eb status && eb open`

**application.zip ready!** Run steps 4-9 to deploy.

