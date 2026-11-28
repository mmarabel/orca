// The person's bubbles in a bot's own Chat, in each picker color, beside a plain chat's.
import { defineFixture } from '../../../../component-fixtures/component-fixture'
import { MessageRow } from './NativeChatMessageRow'
import { NativeChatBotKickoffContext } from '../../native-chat-bot-kickoff-view'
import { chatTakingSends } from '../../../bots/orca-sign-in.test-fixture'
import { cos } from '../../../bots/orca-cloud-sign-in-host-fixture'
import { BOT_AVATAR_COLORS } from '../../../../../../shared/bots/bot-avatar-color'
import {
  NATIVE_CHAT_APPEARANCE_ROOT_CLASS,
  nativeChatAppearanceStyle
} from '../../appearance/native-chat-appearance-style'

const chat = chatTakingSends(async () => true)

const looks = [
  { label: 'Plain chat', kickoff: chat },
  { label: 'No color', kickoff: { ...chat, bot: cos } },
  ...BOT_AVATAR_COLORS.slice(1).map((color) => ({
    label: color,
    kickoff: { ...chat, bot: { ...cos, avatarColor: color } }
  }))
]

function Ask({ look }: { look: (typeof looks)[number] }): React.JSX.Element {
  return (
    <NativeChatBotKickoffContext.Provider value={look.kickoff}>
      <div className="flex flex-col gap-1">
        <span className="text-2xs text-chat-foreground-faint">{look.label}</span>
        <MessageRow
          message={{
            id: `ask-${look.label}`,
            role: 'user',
            timestamp: 1_800_000_000_000,
            source: 'transcript',
            blocks: [
              {
                type: 'text',
                text: 'Draft the update from `notes.md` and send it to [the team](https://example.com).'
              }
            ]
          }}
          expandSignal={false}
          onScrollMessageToTop={() => {}}
        />
      </div>
    </NativeChatBotKickoffContext.Provider>
  )
}

function Looks(): React.JSX.Element {
  const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  return (
    <div
      className={`${NATIVE_CHAT_APPEARANCE_ROOT_CLASS} grid grid-cols-2 gap-x-6 gap-y-3 p-4`}
      style={nativeChatAppearanceStyle({ theme })}
    >
      {looks.map((look) => (
        <Ask key={look.label} look={look} />
      ))}
    </div>
  )
}

export const pickerColors = defineFixture({ width: 760, render: () => <Looks /> })
