/**
 * gog - Google Workspace CLI
 * Skill for QwenPaw - Gmail, Calendar, Drive, Contacts, Sheets, Docs, Tasks
 */

const { spawn } = require('child_process');

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(cmd, args, { shell: true });
    let stdout = '';
    let stderr = '';
    
    proc.stdout.on('data', d => stdout += d);
    proc.stderr.on('data', d => stderr += d);
    proc.on('close', code => {
      if (code === 0) resolve(stdout);
      else reject(new Error(stderr || `Exit code: ${code}`));
    });
    proc.on('error', reject);
  });
}

async function run(input) {
  const { action, service, query, args, options = {} } = input;
  
  const gogOpts = [];
  if (options.json) gogOpts.push('--json');
  if (options.noInput) gogOpts.push('--no-input');
  if (options.account) gogOpts.push('--account', options.account);
  
  // Auth commands
  if (service === 'auth') {
    switch (action) {
      case 'list':
        return { output: await runCommand('gog', ['auth', 'list']) };
      case 'version':
        return { output: await runCommand('gog', ['version']) };
      default:
        throw new Error(`Unknown auth action: ${action}. Use: list`);
    }
  }
  
  // Gmail commands
  if (service === 'gmail') {
    switch (action) {
      case 'search':
        const gmailArgs = ['gmail', 'search', query || '', ...gogOpts];
        if (options.max) gmailArgs.push('--max', options.max.toString());
        return { output: await runCommand('gog', gmailArgs) };
      case 'send':
        const sendArgs = ['gmail', 'send', ...gogOpts, '--to', options.to || ''];
        if (options.subject) sendArgs.push('--subject', options.subject);
        if (options.body) sendArgs.push('--body', options.body);
        if (options.attach) sendArgs.push('--attach', options.attach);
        return { output: await runCommand('gog', sendArgs) };
      case 'messages':
        const msgArgs = ['gmail', 'messages', ...gogOpts];
        if (options.max) msgArgs.push('--max', options.max.toString());
        return { output: await runCommand('gog', msgArgs) };
      case 'get':
        return { output: await runCommand('gog', ['gmail', 'get', args, ...gogOpts]) };
      default:
        throw new Error(`Unknown gmail action: ${action}. Use: search, send, messages, get`);
    }
  }
  
  // Calendar commands
  if (service === 'calendar') {
    switch (action) {
      case 'events':
        const calArgs = ['calendar', 'events', args || 'primary', ...gogOpts];
        if (options.from) calArgs.push('--from', options.from);
        if (options.to) calArgs.push('--to', options.to);
        return { output: await runCommand('gog', calArgs) };
      case 'create':
        const createArgs = ['calendar', 'create', ...gogOpts];
        if (options.summary) createArgs.push('--summary', options.summary);
        if (options.start) createArgs.push('--start', options.start);
        if (options.end) createArgs.push('--end', options.end);
        return { output: await runCommand('gog', createArgs) };
      default:
        throw new Error(`Unknown calendar action: ${action}. Use: events, create`);
    }
  }
  
  // Drive commands
  if (service === 'drive') {
    switch (action) {
      case 'search':
        const driveArgs = ['drive', 'search', query || '', ...gogOpts];
        if (options.max) driveArgs.push('--max', options.max.toString());
        return { output: await runCommand('gog', driveArgs) };
      case 'list':
        const listArgs = ['drive', 'list', ...gogOpts];
        if (options.max) listArgs.push('--max', options.max.toString());
        return { output: await runCommand('gog', listArgs) };
      case 'download':
        const dlArgs = ['drive', 'download', args, ...gogOpts];
        if (options.out) dlArgs.push('--out', options.out);
        return { output: await runCommand('gog', dlArgs) };
      case 'upload':
        const upArgs = ['drive', 'upload', args, ...gogOpts];
        if (options.name) upArgs.push('--name', options.name);
        return { output: await runCommand('gog', upArgs) };
      default:
        throw new Error(`Unknown drive action: ${action}. Use: search, list, download, upload`);
    }
  }
  
  // Contacts commands
  if (service === 'contacts') {
    switch (action) {
      case 'list':
        const cArgs = ['contacts', 'list', ...gogOpts];
        if (options.max) cArgs.push('--max', options.max.toString());
        return { output: await runCommand('gog', cArgs) };
      case 'search':
        return { output: await runCommand('gog', ['contacts', 'search', query, ...gogOpts]) };
      case 'get':
        return { output: await runCommand('gog', ['contacts', 'get', args, ...gogOpts]) };
      default:
        throw new Error(`Unknown contacts action: ${action}. Use: list, search, get`);
    }
  }
  
  // Sheets commands
  if (service === 'sheets') {
    switch (action) {
      case 'get':
        if (!options.sheetId || !args) throw new Error('sheetId and range (args) required');
        return { output: await runCommand('gog', ['sheets', 'get', options.sheetId, args, '--json']) };
      case 'update':
        const updArgs = ['sheets', 'update', options.sheetId, args, '--values-json', JSON.stringify(options.values || [])];
        return { output: await runCommand('gog', updArgs) };
      case 'append':
        const appArgs = ['sheets', 'append', options.sheetId, args, '--values-json', JSON.stringify(options.values || [])];
        return { output: await runCommand('gog', appArgs) };
      case 'clear':
        return { output: await runCommand('gog', ['sheets', 'clear', options.sheetId, args]) };
      case 'metadata':
        if (!options.sheetId) throw new Error('sheetId required');
        return { output: await runCommand('gog', ['sheets', 'metadata', options.sheetId, '--json']) };
      default:
        throw new Error(`Unknown sheets action: ${action}. Use: get, update, append, clear, metadata`);
    }
  }
  
  // Docs commands
  if (service === 'docs') {
    switch (action) {
      case 'cat':
        return { output: await runCommand('gog', ['docs', 'cat', args, ...gogOpts]) };
      case 'export':
        const expArgs = ['docs', 'export', args, ...gogOpts];
        if (options.format) expArgs.push('--format', options.format);
        if (options.out) expArgs.push('--out', options.out);
        return { output: await runCommand('gog', expArgs) };
      case 'copy':
        const cpArgs = ['docs', 'copy', args, ...gogOpts];
        if (options.name) cpArgs.push('--name', options.name);
        return { output: await runCommand('gog', cpArgs) };
      default:
        throw new Error(`Unknown docs action: ${action}. Use: cat, export, copy`);
    }
  }
  
  // Tasks commands
  if (service === 'tasks') {
    switch (action) {
      case 'list':
        return { output: await runCommand('gog', ['tasks', 'list', ...gogOpts]) };
      case 'tasks':
        return { output: await runCommand('gog', ['tasks', 'tasks', args || '@default', ...gogOpts]) };
      case 'add':
        const addArgs = ['tasks', 'add', args, ...gogOpts];
        if (options.title) addArgs.push('--title', options.title);
        if (options.due) addArgs.push('--due', options.due);
        return { output: await runCommand('gog', addArgs) };
      case 'complete':
        return { output: await runCommand('gog', ['tasks', 'complete', args, ...gogOpts]) };
      default:
        throw new Error(`Unknown tasks action: ${action}. Use: list, tasks, add, complete`);
    }
  }
  
  // Version check
  if (action === 'version') {
    return { output: await runCommand('gog', ['version']) };
  }
  
  // Default info
  return { 
    installed: true,
    version: '0.1.0',
    services: ['gmail', 'calendar', 'drive', 'contacts', 'sheets', 'docs', 'tasks', 'auth'],
    message: 'gog is installed. Run "gog auth add <email>" to authenticate with Google.'
  };
}

module.exports = { run };