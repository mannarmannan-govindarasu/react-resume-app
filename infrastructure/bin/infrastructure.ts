#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { PortfolioStack } from '../lib/portfolio-stack';

const app = new cdk.App();

// Configuration from environment variables
const config = {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT || process.env.AWS_ACCOUNT_ID,
    region: process.env.CDK_DEFAULT_REGION || process.env.AWS_REGION || 'us-east-1',
  },
  domainName: process.env.DOMAIN_NAME || '',
  certificateArn: process.env.CERTIFICATE_ARN || '',
  mongodbUri: process.env.MONGODB_URI || '',
};

new PortfolioStack(app, 'PortfolioStack', {
  env: config.env,
  description: 'MERN Portfolio Application Stack',
  domainName: config.domainName,
  certificateArn: config.certificateArn,
  mongodbUri: config.mongodbUri,
});

app.synth();

