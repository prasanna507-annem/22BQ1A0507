"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.log = log;
const axios_1 = __importDefault(require("axios"));
const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';
const ACCESS_TOKEN = 'PnVBFV'; // Replace with the token from Step 1
async function log(stack, level, pkg, message) {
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
    if ((stack === 'backend' && !validBackendPackages.includes(pkg)) ||
        (stack === 'frontend' && !validFrontendPackages.includes(pkg))) {
        throw new Error(`Invalid package value for ${stack}`);
    }
    const logData = {
        stack,
        level,
        package: pkg,
        message,
    };
    try {
        const response = await axios_1.default.post(LOG_API_URL, logData, {
            headers: {
                Authorization: `Bearer ${ACCESS_TOKEN}`,
                'Content-Type': 'application/json',
            },
        });
        console.log('Log created:', response.data);
    }
    catch (error) {
        console.error('Failed to log:', error);
    }
}
//# sourceMappingURL=logger.js.map