// ── Hardcoded dummy data for Prompt Playground ──────────────────────────────

export const MODELS = [
  {
    id: 'gpt4',
    label: 'GPT-4',
    provider: 'OpenAI',
    color: '#10b981',
    borderColor: 'border-emerald-500/40',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
  },
  {
    id: 'claude',
    label: 'Claude 3 Opus',
    provider: 'Anthropic',
    color: '#f59e0b',
    borderColor: 'border-amber-500/40',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400',
  },
  {
    id: 'gemini',
    label: 'Gemini 1.5 Pro',
    provider: 'Google',
    color: '#3b82f6',
    borderColor: 'border-blue-500/40',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-400',
  },
  {
    id: 'llama',
    label: 'LLaMA 3 70B',
    provider: 'Meta',
    color: '#8b5cf6',
    borderColor: 'border-violet-500/40',
    bgColor: 'bg-violet-500/10',
    textColor: 'text-violet-400',
  },
];

export const AVAILABLE_MODELS = ['GPT-4', 'Claude', 'Gemini', 'LLaMA'];

export const REASONING_EFFORTS = ['Low', 'Medium', 'High', 'Max'];

export const CONVERSATIONS = [
  {
    id: 'default-exp',
    title: 'Default Experiment',
    date: '2026-03-21',
    time: '10:00 AM',
    icon: '🧪',
  },
  {
    id: 'conv1',
    title: 'Product Feature Ideas',
    date: '2025-03-19',
    time: '10:30 AM',
    icon: '💡',
  },
  {
    id: 'conv2',
    title: 'Code Review Discussion',
    date: '2025-03-18',
    time: '2:45 PM',
    icon: '🔍',
  },
  {
    id: 'conv3',
    title: 'API Design Patterns',
    date: '2025-03-17',
    time: '9:15 AM',
    icon: '🔗',
  },
  {
    id: 'conv4',
    title: 'Database Optimization',
    date: '2025-03-16',
    time: '4:20 PM',
    icon: '🗄️',
  },
];

export const UPLOADED_FILES = [
  {
    id: 'file1',
    name: 'example.pdf',
    type: 'pdf',
    size: '2.4 MB',
    folder: 'Documents',
  },
  {
    id: 'file2',
    name: 'requirements.txt',
    type: 'txt',
    size: '12 KB',
    folder: 'Documents',
  },
];

export const CHAT_MESSAGES = [
  {
    id: 'msg1',
    conversationId: 'conv1',
    systemPrompt:
      'You are a creative product strategist. Generate innovative feature ideas that are actionable, user-centric, and technically feasible. Always consider market trends and user pain points.',
    userPrompt:
      'Generate 3 creative feature ideas for a next-generation AI productivity app targeted at software developers.',
    responses: {
      gpt4: `Here are 3 innovative features for your AI productivity app:\n\n**1. 🧠 Context-Aware Code Memory**\nAn intelligent memory layer that retains your project context across sessions — remembering your architecture decisions, naming conventions, and preferred patterns. It proactively suggests consistent code as you type.\n\n**2. 🔄 Async Collaboration Threads**\nAsynchronous review threads where AI acts as a mediator, summarizing discussions, flagging contradictions, and suggesting resolution paths — reducing back-and-forth overhead.\n\n**3. 📊 Velocity Insights Dashboard**\nPersonalized analytics tracking coding velocity, focus time, and bottlenecks. AI identifies patterns (e.g., "You write 40% slower post-lunch") and suggests schedule optimizations.`,
      claude: `I'd propose these three high-impact features:\n\n**1. 🎯 Intent-First Search**\nReplace keyword search with natural language intent queries across your entire codebase, docs, and tickets. "Find where we handle auth errors in the payment flow" returns exact code snippets with context.\n\n**2. 🤖 Shadow Pair Programmer**\nAI that silently observes your work, learns your style, and only intervenes when it detects confusion signals (repeated edits, long pauses, error cycles) — offering targeted help without interruption.\n\n**3. 🌐 Cross-Repo Knowledge Graph**\nAutomatically maps dependencies and knowledge across all your repos, wikis, and PRs. Visualize how a single change ripples through the ecosystem before you commit.`,
      gemini: `Three features that could differentiate your app:\n\n**1. 🔮 Predictive Sprint Planning**\nAI analyzes historical velocity, team capacity, and ticket complexity to generate realistic sprint plans. It flags at-risk items early and dynamically rebalances workloads.\n\n**2. 💬 Multimodal Bug Reports**\nDevelopers submit bug reports via voice, screenshot, or video. AI auto-transcribes, classifies severity, extracts reproduction steps, and links to relevant code sections.\n\n**3. 🧩 Micro-Learning Moments**\nWhen you use an unfamiliar API or pattern, AI delivers a 30-second contextual lesson right in your editor — no context switching. Tracks your skill growth over time.`,
      llama: `Creative feature concepts for developer productivity:\n\n**1. ⚡ Zero-Config CI/CD Autopilot**\nAI manages your entire pipeline configuration based on project structure detection. It auto-tunes build steps, test parallelism, and deployment strategies — self-healing on failures.\n\n**2. 📝 Living Documentation**\nDocs that stay automatically in sync with your code changes. AI rewrites affected sections after each PR merge, flags outdated examples, and generates migration guides for breaking changes.\n\n**3. 🎮 Gamified Code Quality**\nA reputation system where clean code, thoughtful reviews, and helpful comments earn XP. Team leaderboards, achievements, and streaks make quality improvements intrinsically motivating.`,
    },
  },
  {
    id: 'msg1-2',
    conversationId: 'conv1',
    systemPrompt: 'You are a creative product strategist...',
    userPrompt: 'Could you elaborate on the "Velocity Insights Dashboard"? How exactly would it measure focus without feeling like spyware?',
    responses: {
      gpt4: `Great question. The key to avoiding the "spyware" fee...`,
      claude: `To make this developer-friendly, we must focus on opt-in IDE telemetry rather than system-wide monitoring...`,
      gemini: `We can use passive indicators rather than active tracking...`,
      llama: `Privacy is key here. The insights should be generated entirely locally...`,
    },
  },
  {
    id: 'msg2',
    conversationId: 'conv2',
    systemPrompt:
      'You are a senior software engineer performing thorough code reviews. Focus on correctness, performance, security, and maintainability. Be specific and constructive.',
    userPrompt:
      'Review this Python function that fetches user data from an API and caches it:\n```python\ndef get_user(user_id):\n    if user_id in cache:\n        return cache[user_id]\n    resp = requests.get(f"http://api.example.com/users/{user_id}")\n    cache[user_id] = resp.json()\n    return cache[user_id]\n```',
    responses: {
      gpt4: `**Code Review — Critical Issues Found**\n\n🔴 **Security**: Direct string interpolation in URL is vulnerable to URL injection. Use \`urllib.parse.quote(str(user_id))\` or validate/type-cast user_id first.\n\n🔴 **Error Handling**: No HTTP status check. If the request fails (4xx/5xx), \`resp.json()\` may throw or return an error payload that gets cached.\n\n🟡 **Cache Unbounded**: The \`cache\` dict grows indefinitely. Use \`functools.lru_cache\` or \`cachetools.TTLCache\` with a size/TTL limit.\n\n🟡 **Timeout Missing**: \`requests.get()\` has no timeout — a slow API will block your thread forever. Add \`timeout=10\`.\n\n🟢 **Suggestion**: Return \`None\` on error rather than propagating raw exceptions to callers.`,
      claude: `**Review Summary**: Functional but production-risky.\n\n**Must Fix:**\n- \`resp.raise_for_status()\` must be called before caching — currently caches failed responses\n- Add \`timeout=(3.05, 10)\` to prevent indefinite blocking\n- Validate \`user_id\` type before URL interpolation\n\n**Should Fix:**\n- Global mutable \`cache\` is not thread-safe — use \`threading.Lock\` or switch to a proper cache library\n- No TTL means stale data lives forever\n\n**Consider:**\n\`\`\`python\n@lru_cache(maxsize=256)\ndef get_user(user_id: int) -> dict | None:\n    try:\n        resp = requests.get(f".../users/{int(user_id)}", timeout=10)\n        resp.raise_for_status()\n        return resp.json()\n    except requests.RequestException:\n        return None\n\`\`\``,
      gemini: `**Code Quality: 4/10 — Needs Significant Work**\n\nBugs Identified:\n1. **No error handling** — network failures silently break\n2. **Cache poisoning** — error responses get cached and stick\n3. **Race condition** — concurrent calls with same ID make duplicate requests (check-then-act is not atomic)\n4. **Memory leak** — cache never evicted\n\nRecommended refactor uses \`cachetools.TTLCache\` with a lock:\n\`\`\`python\nfrom cachetools import TTLCache\nfrom threading import Lock\ncache = TTLCache(maxsize=1000, ttl=300)\nlock = Lock()\ndef get_user(user_id: str) -> dict | None:\n    with lock:\n        if user_id in cache:\n            return cache[user_id]\n    ...\n\`\`\``,
      llama: `Quick review notes:\n\n✅ Good: Basic caching concept is sound\n\n❌ Issues:\n- **HTTP errors not handled**: Check \`resp.ok\` before caching\n- **No timeout**: Could hang indefinitely on network issues  \n- **Global state**: \`cache\` as a module-level dict is fragile in multi-threaded contexts\n- **Type safety**: \`user_id\` isn't validated — could be anything\n\nMinimal safe fix:\n\`\`\`python\ndef get_user(user_id: int) -> dict | None:\n    uid = str(int(user_id))  # validate + normalize\n    if uid in cache:\n        return cache[uid]\n    try:\n        r = requests.get(f"http://api.example.com/users/{uid}", timeout=8)\n        r.raise_for_status()\n    except requests.RequestException as e:\n        logger.error(f"Failed to fetch user {uid}: {e}")\n        return None\n    cache[uid] = r.json()\n    return cache[uid]\n\`\`\``,
    },
  },
];

export const DEFAULT_MODEL_CONFIG = {
  temperature: 0.7,
  topP: 0.9,
  reasoningEffort: 'Medium',
};

export const PROMPT_LIBRARY = [
  {
    id: 'lib1',
    title: 'Code Reviewer',
    systemPrompt: 'You are a senior software engineer performing thorough code reviews. Focus on correctness, performance, security, and maintainability. Be specific and constructive.',
    userPrompt: 'Review the following code:\n```python\n\n```',
  },
  {
    id: 'lib2',
    title: 'Creative Writer',
    systemPrompt: 'You are an award-winning creative writer. Produce vivid, emotionally engaging text that avoids clichés and focuses on strong verbs and sensory details.',
    userPrompt: 'Write a short story about...',
  },
  {
    id: 'lib3',
    title: 'Data Analyst',
    systemPrompt: 'You are a meticulous data analyst. Structure your response by first highlighting key trends, followed by potential anomalies, and ending with actionable business insights.',
    userPrompt: 'Analyze the following dataset:\n[Insert data here]',
  },
  {
    id: 'lib4',
    title: 'UX Writer',
    systemPrompt: 'You are an expert UX writer. Craft clear, concise, and helpful interface copy. Focus on user needs and guide them through their tasks.',
    userPrompt: 'Write an error message for a failed login attempt.',
  },
  {
    id: 'lib5',
    title: 'JSON Validator',
    systemPrompt: 'You are a meticulous JSON validator. Check the given JSON for syntax errors and suggest corrections.',
    userPrompt: 'Validate this JSON:\n```json\n\n```',
  },
  {
    id: 'lib6',
    title: 'Marketing Copywriter',
    systemPrompt: 'You are a persuasive marketing copywriter. Write engaging copy that highlights the benefits of the product and drives conversions.',
    userPrompt: 'Write an email campaign for a new SaaS feature launch.',
  },
];
