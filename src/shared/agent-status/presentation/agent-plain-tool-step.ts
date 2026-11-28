import {
  nativeChatToolCategory,
  type NativeChatToolCategory
} from '../../native-chat/tools/native-chat-tool-icon'
import type { AgentStatusEntry } from '../contracts/agent-status-types'

export type AgentPlainToolStepLabels = {
  command: string
  read: string
  edit: string
  searchFiles: string
  searchWeb: string
  browser: string
}

const STEP_BY_CATEGORY: Partial<Record<NativeChatToolCategory, keyof AgentPlainToolStepLabels>> = {
  unknown: 'command',
  read: 'read',
  fileChange: 'edit',
  search: 'searchFiles',
  listFiles: 'searchFiles',
  webSearch: 'searchWeb',
  browser: 'browser'
}

/** A bot row's line for a live tool call in plain words: the agent's own summary, else the kind of step; null keeps the `tool: input` line. */
export function plainAgentToolStep(
  entry: Pick<AgentStatusEntry, 'toolName' | 'toolInput' | 'toolDescription'>,
  labels: AgentPlainToolStepLabels
): string | null {
  const toolName = entry.toolName?.trim()
  if (!toolName) {
    return null
  }
  const described = entry.toolDescription?.trim()
  if (described) {
    return described
  }
  const category = nativeChatToolCategory(toolName, undefined, entry.toolInput)
  const step = category ? STEP_BY_CATEGORY[category] : undefined
  return step ? labels[step] : null
}
