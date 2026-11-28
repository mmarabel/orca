// The person's own message bubble, for their prompts and anything else they said in the chat.
import { useContext } from 'react'
import { cn } from '@/lib/class-names'
import { NativeChatBotKickoffContext } from '../../native-chat-bot-kickoff-view'
import {
  DEFAULT_BOT_AVATAR_COLOR,
  isDarkBotAvatarColor
} from '../../../../../../shared/bots/bot-avatar-color'

// PROTOTYPE: strength switch for the review captures; the PR keeps one.
function botBubbleFill(): 'tint' | 'solid' {
  return 'tint'
}
const BOT_BUBBLE_FILL = botBubbleFill()

type BotBubbleStyle = React.CSSProperties & Record<`--${string}`, string>

/** In a bot's own Chat, the person's bubbles take the bot's color, so each bot's Chat reads as its own. */
function useBotChatBubbleStyle(): BotBubbleStyle | undefined {
  const bot = useContext(NativeChatBotKickoffContext)?.bot
  if (!bot) {
    return undefined
  }
  const color = bot.avatarColor ?? DEFAULT_BOT_AVATAR_COLOR
  if (BOT_BUBBLE_FILL === 'solid') {
    const ink = isDarkBotAvatarColor(color) ? '#f0f0f0' : '#0a0a0a'
    return {
      backgroundColor: color,
      '--chat-source-background': color,
      '--chat-source-foreground': ink,
      '--chat-source-muted-foreground': `color-mix(in srgb, ${ink} 62%, ${color})`,
      '--chat-user-border': `color-mix(in srgb, ${ink} 12%, transparent)`
    }
  }
  return {
    // A property, not the surface variable: the tint mixes into the surface it inherits.
    backgroundColor: `color-mix(in srgb, ${color} 22%, var(--chat-user-surface))`,
    '--chat-user-border': `color-mix(in srgb, ${color} 40%, transparent)`
  }
}

export function NativeChatUserBubble({
  className,
  children
}: {
  className?: string
  children: React.ReactNode
}): React.JSX.Element {
  const botStyle = useBotChatBubbleStyle()
  return (
    <div
      className={cn(
        BOT_BUBBLE_FILL === 'solid' && botStyle && 'native-chat-appearance',
        'max-w-[80%] rounded-xl border border-chat-user-border bg-chat-user-surface px-3.5 py-2.5 text-sm text-chat-foreground-strong',
        className
      )}
      style={botStyle}
    >
      {children}
    </div>
  )
}
