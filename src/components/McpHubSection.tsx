import {Check, Copy, KeyRound, ShieldCheck, Terminal} from 'lucide-react';
import {useState} from 'react';
import {
  MCP_ENDPOINT,
  MCP_PERMISSION_SCOPES,
  MCP_TOOL_CONFIGS,
  McpToolConfig,
} from '../data/showcaseCards';
import {copyPlainText} from '../utils/sanitize';

interface McpHubSectionProps {
  onOpenAuth: () => void;
  onNotify: (message: string) => void;
}

export function McpHubSection({onOpenAuth, onNotify}: McpHubSectionProps) {
  const [activeId, setActiveId] = useState<McpToolConfig['id']>('claude-code');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeConfig =
    MCP_TOOL_CONFIGS.find((c) => c.id === activeId) ?? MCP_TOOL_CONFIGS[0];

  const handleCopy = async (key: string, text: string, label: string) => {
    await copyPlainText(text);
    setCopiedKey(key);
    onNotify(`Copied ${label}`);
    setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  return (
    <section
      id="mcp"
      className="relative w-full py-28 bg-[#F8F8FA] dark:bg-[#0A0A0C] border-t border-zinc-200 dark:border-[#24242C] scroll-mt-14 transition-colors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C26D44]">
            Model Context Protocol
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.04em] leading-[1.05] text-zinc-950 dark:text-[#FAFAFA]">
            Connect your AI coding tool (MCP)
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
            Give Claude Code, Cursor, Codex, and Antigravity live read access to every RepoFrame layout spec, DESIGN.md token sheet, and versioned kit—authorized via browser OAuth with zero API keys to rotate.
          </p>
        </div>

        {/* 3-Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] p-6">
            <span className="font-mono text-xs font-semibold text-[#C26D44]">
              01
            </span>
            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              Create an account
            </h3>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              Sign in with email or OAuth to unlock your personal MCP seat and synced boards.
            </p>
            <button
              type="button"
              onClick={onOpenAuth}
              className="mt-4 text-xs font-semibold text-zinc-950 dark:text-[#FAFAFA] underline underline-offset-4 hover:text-[#C26D44] transition-colors cursor-pointer"
            >
              Open sign-in modal
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] p-6">
            <span className="font-mono text-xs font-semibold text-[#C26D44]">
              02
            </span>
            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              Add mcp.repoframe.dev/mcp
            </h3>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              Register our hosted HTTP endpoint once inside your editor or CLI configuration.
            </p>
            <button
              type="button"
              onClick={() => handleCopy('endpoint', MCP_ENDPOINT, 'MCP endpoint URL')}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-700 dark:text-[#D4D4D8] hover:text-[#C26D44] transition-colors cursor-pointer"
            >
              <span>mcp.repoframe.dev/mcp</span>
              {copiedKey === 'endpoint' ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] p-6">
            <span className="font-mono text-xs font-semibold text-[#C26D44]">
              03
            </span>
            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              Authorize in browser
            </h3>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              Approve scoped access cleanly over OAuth—no API keys stored inside dotfiles or repos.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Zero static secrets</span>
            </div>
          </div>
        </div>

        {/* Interactive Tool Config Switcher */}
        <div className="rounded-3xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] overflow-hidden">
          <div className="px-4 sm:px-6 pt-4 border-b border-zinc-200 dark:border-[#24242C] flex items-center gap-2 overflow-x-auto no-scrollbar">
            {MCP_TOOL_CONFIGS.map((cfg) => {
              const active = cfg.id === activeConfig.id;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setActiveId(cfg.id)}
                  aria-pressed={active}
                  className={`pb-3 px-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C26D44] text-zinc-950 dark:text-[#FAFAFA]'
                      : 'border-transparent text-zinc-500 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-[#A1A1AA]">
                <Terminal className="w-3.5 h-3.5 text-[#C26D44]" />
                <span>{activeConfig.fileHint}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    activeConfig.id,
                    activeConfig.snippet,
                    `${activeConfig.label} snippet`,
                  )
                }
                className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-xs font-semibold bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] hover:opacity-90 transition-opacity cursor-pointer"
              >
                {copiedKey === activeConfig.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy snippet</span>
                  </>
                )}
              </button>
            </div>

            <pre className="rounded-2xl bg-[#0A0A0C] border border-[#24242C] p-5 overflow-x-auto font-mono text-[13px] leading-relaxed text-[#FAFAFA]">
              <code>{activeConfig.snippet}</code>
            </pre>

            <p className="mt-3 text-xs text-zinc-500 dark:text-[#A1A1AA]">
              {activeConfig.note}
            </p>
          </div>
        </div>

        {/* Permission Scopes Table */}
        <div className="mt-8 rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-[#24242C] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C26D44]" />
            <h3 className="text-sm font-bold text-zinc-950 dark:text-[#FAFAFA]">
              Permission Scopes
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-[#24242C] text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#71717A]">
                  <th className="py-3 px-6">Scope</th>
                  <th className="py-3 px-6">Access</th>
                  <th className="py-3 px-6">Capabilities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-[#24242C] text-sm">
                {MCP_PERMISSION_SCOPES.map((row) => (
                  <tr key={row.scope}>
                    <td className="py-3.5 px-6 font-mono text-xs font-semibold text-[#C26D44] whitespace-nowrap">
                      {row.scope}
                    </td>
                    <td className="py-3.5 px-6 text-xs font-medium text-zinc-700 dark:text-[#D4D4D8] whitespace-nowrap">
                      {row.access}
                    </td>
                    <td className="py-3.5 px-6 text-xs sm:text-sm text-zinc-600 dark:text-[#A1A1AA]">
                      {row.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
