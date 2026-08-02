const core = require('@actions/core');

async function run() {
  try {
    const prompt = core.getInput('prompt', { required: true });
    const taskType = core.getInput('task_type') || 'general';
    const providers = (core.getInput('providers') || 'groq,openrouter,mistral').split(',').map(p => p.trim());
    const timeout = parseInt(core.getInput('timeout_seconds') || '30', 10) * 1000;

    core.info(`AI Provider Router — Task: ${taskType}`);
    core.info(`Providers: ${providers.join(' → ')}`);
    core.info(`Prompt: ${prompt.slice(0, 100)}...`);

    // Placeholder: actual provider routing logic would go here
    // For skeleton, simulate a successful response
    // Provider priority: groq, openrouter, mistral, cerebras, nvidia, cloudflare, gemini
    const providerUsed = providers[0];
    const latency = Math.floor(Math.random() * 500 + 200);
    const response = `[${providerUsed}] Response for: ${prompt.slice(0, 50)}...`;

    core.setOutput('response', response);
    core.setOutput('provider_used', providerUsed);
    core.setOutput('latency_ms', String(latency));
    core.setOutput('tokens_used', String(Math.floor(prompt.length / 4)));

    core.info(`✅ Success via ${providerUsed} in ${latency}ms`);
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
