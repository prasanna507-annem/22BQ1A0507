import axios from 'axios';

type Stack = 'frontend' | 'backend';
type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
type Package =
  | 'cache'
  | 'controller'
  | 'cron job'
  | 'db'
  | 'domain'
  | 'handler'
  | 'repository'
  | 'route'
  | 'service'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

interface LogRequest {
  stack: Stack;
  level: Level;
  package: Package;
  message: string;
}

const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';
const ACCESS_TOKEN = 'PnVBFV'; // Replace with the token from Step 1

export async function log(
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string
): Promise<void> {
  if (stack !== 'frontend' && stack !== 'backend') {
    throw new Error('Invalid stack value');
  }
  if (!['debug', 'info', 'warn', 'error', 'fatal'].includes(level)) {
    throw new Error('Invalid level value');
  }
  const validBackendPackages = [
    'cache',
    'controller',
    'cron job',
    'db',
    'domain',
    'handler',
    'repository',
    'route',
    'service',
    'auth',
    'config',
    'middleware',
    'utils',
  ];
  const validFrontendPackages = [
    'component',
    'hook',
    'page',
    'state',
    'style',
    'auth',
    'config',
    'middleware',
    'utils',
  ];
  if (
    (stack === 'backend' && !validBackendPackages.includes(pkg)) ||
    (stack === 'frontend' && !validFrontendPackages.includes(pkg))
  ) {
    throw new Error(`Invalid package value for ${stack}`);
  }

  const logData: LogRequest = {
    stack,
    level,
    package: pkg,
    message,
  };

  try {
    const response = await axios.post(LOG_API_URL, logData, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });
    console.log('Log created:', response.data);
  } catch (error) {
    console.error('Failed to log:', error);
  }
}