import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Archive,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  KeyRound,
  LockKeyhole,
  Mail,
  MoreHorizontal,
  Moon,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sun,
  Upload,
} from 'lucide-react'
import './App.css'

type Alias = {
  address: string
  customer: string
  service: string
  messages: number
  unread: number
  risk: 'low' | 'medium' | 'high'
}

type Message = {
  id: string
  alias: string
  sender: string
  subject: string
  preview: string
  received: string
  folder: string
  status: 'Unread' | 'Read' | 'Action needed' | 'Receipt'
}

const aliases: Alias[] = [
  {
    address: 'marketplace.4h7d@icloud.com',
    customer: 'Acme Studio',
    service: 'Brand setup package',
    messages: 6,
    unread: 2,
    risk: 'medium',
  },
  {
    address: 'orders.k92p@icloud.com',
    customer: 'Northstar Shop',
    service: 'Automation support',
    messages: 4,
    unread: 0,
    risk: 'low',
  },
  {
    address: 'social.r5pt@icloud.com',
    customer: 'Loop Social',
    service: 'Launch consultation',
    messages: 9,
    unread: 3,
    risk: 'high',
  },
  {
    address: 'travel.u7qz@icloud.com',
    customer: 'Hotel Desk',
    service: 'Inbox cleanup',
    messages: 3,
    unread: 1,
    risk: 'low',
  },
]

const DEFAULT_ACCESS_PASSWORD = 'servicemail'

const initialMessages: Message[] = [
  {
    id: 'msg-1',
    alias: 'marketplace.4h7d@icloud.com',
    sender: 'Acme Studio',
    subject: 'Final copy for the onboarding page',
    preview: 'Delivered-To matched the customer alias issued for Brand setup package.',
    received: '09:42',
    folder: 'Client Work',
    status: 'Unread',
  },
  {
    id: 'msg-2',
    alias: 'marketplace.4h7d@icloud.com',
    sender: 'Acme Studio',
    subject: 'Can you confirm the launch checklist?',
    preview: 'X-Original-To identifies this message as alias-specific.',
    received: '08:18',
    folder: 'Client Work',
    status: 'Action needed',
  },
  {
    id: 'msg-3',
    alias: 'orders.k92p@icloud.com',
    sender: 'Northstar Shop',
    subject: 'Automation access notes',
    preview: 'To header matched the issued Hide My Email address.',
    received: 'Yesterday',
    folder: 'Support',
    status: 'Read',
  },
  {
    id: 'msg-4',
    alias: 'social.r5pt@icloud.com',
    sender: 'Loop Social',
    subject: 'Updated launch materials',
    preview: 'Received chain contains the generated alias before forwarding.',
    received: 'Jun 24',
    folder: 'Consulting',
    status: 'Receipt',
  },
]

function App() {
  const [aliasInput, setAliasInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [selectedAlias, setSelectedAlias] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [accessError, setAccessError] = useState('')
  const [isOwnerView, setIsOwnerView] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(false)
  const [liveMessages, setLiveMessages] = useState(initialMessages)
  const [lastLiveUpdate, setLastLiveUpdate] = useState('')

  const hasLookup = selectedAlias.length > 0
  const activeAlias = hasLookup && isAuthorized
    ? aliases.find((alias) => alias.address === selectedAlias)
    : undefined
  const aliasMessages = useMemo(
    () => liveMessages.filter((message) => message.alias === selectedAlias),
    [liveMessages, selectedAlias],
  )

  useEffect(() => {
    if (!isAuthorized || !activeAlias) return

    const timer = window.setTimeout(() => {
      setLiveMessages((currentMessages) => {
        const alreadyAdded = currentMessages.some((message) => message.id === 'msg-live-1')
        if (alreadyAdded || selectedAlias !== 'marketplace.4h7d@icloud.com') {
          return currentMessages
        }

        setLastLiveUpdate('New message received live')
        return [
          {
            id: 'msg-live-1',
            alias: selectedAlias,
            sender: 'Acme Studio',
            subject: 'Fresh update from the client portal',
            preview: 'This arrived through the live mailbox subscription without refreshing.',
            received: 'Now',
            folder: 'Client Work',
            status: 'Unread',
          },
          ...currentMessages,
        ]
      })
    }, 6500)

    return () => window.clearTimeout(timer)
  }, [activeAlias, isAuthorized, selectedAlias])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkTheme)
  }, [isDarkTheme])

  function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedAlias = aliasInput.trim().toLowerCase()

    if (passwordInput !== DEFAULT_ACCESS_PASSWORD) {
      setSelectedAlias(normalizedAlias)
      setIsAuthorized(false)
      setAccessError('Enter the access password provided with this email address.')
      return
    }

    setSelectedAlias(normalizedAlias)
    setIsAuthorized(true)
    setAccessError('')
    setLastLiveUpdate('')
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Mail size={22} />
          </div>
          <div>
            <h1>ServiceMail</h1>
            <p>Alias-based client mail portal</p>
          </div>
        </div>
        <div className="top-actions" aria-label="Portal actions">
          <button
            className="icon-button"
            type="button"
            aria-label={isDarkTheme ? 'Use light mode' : 'Use dark mode'}
            onClick={() => setIsDarkTheme((current) => !current)}
          >
            {isDarkTheme ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {isOwnerView ? (
            <button className="status-pill" type="button">
              <span className="live-dot" />
              Owner console
            </button>
          ) : (
            <button className="status-pill client-status" type="button">
              <ShieldCheck size={16} />
              Client lookup
            </button>
          )}
          <button
            className="owner-button"
            type="button"
            onClick={() => setIsOwnerView((current) => !current)}
          >
            <LockKeyhole size={16} />
            {isOwnerView ? 'Exit owner view' : 'Owner sign in'}
          </button>
        </div>
      </header>

      {isOwnerView ? (
        <OwnerConsole
          setAliasInput={setAliasInput}
          setPasswordInput={setPasswordInput}
          setSelectedAlias={setSelectedAlias}
          setIsAuthorized={setIsAuthorized}
        />
      ) : (
        <>
          <section className="lookup-panel" aria-labelledby="lookup-title">
            <div className="lookup-copy">
              <span>Customer access</span>
              <h2 id="lookup-title">Enter the Hide My Email address you received</h2>
              <p>
                The app searches the seller destination mailbox and returns only messages tied to
                that generated address.
              </p>
            </div>
            <form className="lookup-form" onSubmit={handleLookup}>
              <label htmlFor="alias-search">Hide My Email address</label>
              <div className="lookup-control">
                <Search size={18} />
                <input
                  id="alias-search"
                  type="email"
                  value={aliasInput}
                  onChange={(event) => setAliasInput(event.target.value)}
                  placeholder="example.alias@icloud.com"
                />
              </div>
              <label htmlFor="alias-password">Access password</label>
              <div className="lookup-control password-control">
                <LockKeyhole size={18} />
                <input
                  id="alias-password"
                  type="password"
                  value={passwordInput}
                  onChange={(event) => setPasswordInput(event.target.value)}
                  placeholder="Password provided by seller"
                  autoComplete="current-password"
                />
                <button className="primary-button" type="submit">
                  Fetch messages
                </button>
              </div>
              {accessError ? <p className="form-error" role="alert">{accessError}</p> : null}
            </form>
          </section>

          <section className="result-panel" aria-labelledby="result-title">
            <div className="mail-toolbar">
              <div>
                <span>Alias result</span>
                <strong id="result-title">
                  {activeAlias
                    ? activeAlias.address
                    : hasLookup && isAuthorized
                      ? 'No matching alias found'
                      : hasLookup
                        ? 'Password required'
                        : 'Waiting for customer alias'}
                </strong>
              </div>
              {activeAlias ? (
                <div className="toolbar-actions">
                  <span className="live-listener">
                    <span className="live-dot" />
                    Listening for new mail
                  </span>
                  <button className="tool-button" type="button">
                    <Download size={16} />
                    Export
                  </button>
                  <button className="tool-button" type="button">
                    <RefreshCw size={16} />
                    Resync
                  </button>
                </div>
              ) : null}
            </div>

            {activeAlias ? (
              <>
                <div className="client-summary">
                  <div>
                    <span>Customer</span>
                    <strong>{activeAlias.customer}</strong>
                  </div>
                  <div>
                    <span>Service</span>
                    <strong>{activeAlias.service}</strong>
                  </div>
                  <div>
                    <span>Messages</span>
                    <strong>{aliasMessages.length}</strong>
                  </div>
                  <div>
                    <span>Unread</span>
                    <strong>{aliasMessages.filter((message) => message.status === 'Unread').length}</strong>
                  </div>
                </div>

                {lastLiveUpdate ? (
                  <div className="live-update" role="status">
                    <CheckCircle2 size={17} />
                    {lastLiveUpdate}
                  </div>
                ) : null}
                <MessageTable messages={aliasMessages} />
              </>
            ) : (
              <div className="empty-state">
                <ShieldCheck size={24} />
                <strong>
                  {hasLookup
                    ? isAuthorized
                      ? 'No messages are exposed for that address.'
                      : 'Password is required before messages can be fetched.'
                    : 'Only alias-scoped messages appear here.'}
                </strong>
                <p>
                  {hasLookup
                    ? isAuthorized
                      ? 'Check the alias spelling or ask the seller to issue a valid lookup address.'
                      : 'Use the password provided by the seller for this generated email address.'
                    : 'Enter the generated Hide My Email address you received from the seller.'}
                </p>
              </div>
            )}
          </section>

          <footer className="security-footer">
            <span>Important limitation</span>
            <p>
              Apple does not expose Hide My Email aliases as separate inboxes. This app reads
              the seller destination mailbox and filters forwarded messages by the generated alias.
            </p>
          </footer>
        </>
      )}
    </main>
  )
}

function OwnerConsole({
  setAliasInput,
  setPasswordInput,
  setSelectedAlias,
  setIsAuthorized,
}: {
  setAliasInput: (value: string) => void
  setPasswordInput: (value: string) => void
  setSelectedAlias: (value: string) => void
  setIsAuthorized: (value: boolean) => void
}) {
  return (
    <section className="owner-console" aria-label="Owner controls">
      <div className="owner-header">
        <div>
          <span>Owner console</span>
          <strong>Mailbox and issued aliases</strong>
        </div>
        <div className="owner-header-actions">
          <button className="tool-button" type="button">
            <RefreshCw size={16} />
            Sync
          </button>
          <button className="primary-button" type="button">
            <Upload size={16} />
            Import
          </button>
        </div>
      </div>

      <div className="owner-grid">
        <section className="owner-card" aria-labelledby="owner-aliases-title">
          <div className="panel-title">
            <div>
              <span>Aliases</span>
              <strong id="owner-aliases-title">{aliases.length} client addresses</strong>
            </div>
          </div>

          <div className="alias-list compact-alias-list">
            {aliases.map((alias) => (
              <button
                className="alias-row"
                type="button"
                key={alias.address}
                onClick={() => {
                  setAliasInput(alias.address)
                  setPasswordInput(DEFAULT_ACCESS_PASSWORD)
                  setSelectedAlias(alias.address)
                  setIsAuthorized(true)
                }}
              >
                <div className="alias-leading">
                  <span className={`risk-dot ${alias.risk}`} />
                  <div>
                    <strong>{alias.customer}</strong>
                    <span>{alias.address}</span>
                  </div>
                </div>
                <div className="alias-counts">
                  <strong>{alias.messages}</strong>
                  <span>{alias.unread} unread</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="owner-card" aria-labelledby="owner-mailbox-title">
          <div className="panel-title">
            <div>
              <span>Mailbox</span>
              <strong id="owner-mailbox-title">iCloud destination inbox</strong>
            </div>
            <span className="owner-badge">
              <span className="live-dot" />
              Ready
            </span>
          </div>

          <div className="owner-fields">
            <label className="field">
              <span>Provider</span>
              <button className="select-control" type="button">
                iCloud Mail
                <ChevronDown size={16} />
              </button>
            </label>
            <label className="field">
              <span>IMAP host</span>
              <input value="imap.mail.me.com" readOnly />
            </label>
            <label className="field">
              <span>Port</span>
              <input value="993 SSL" readOnly />
            </label>
          </div>

          <div className="owner-mini-grid">
            <div className="owner-info-tile">
              <LockKeyhole size={17} />
              <div>
                <span>Client password</span>
                <strong>{DEFAULT_ACCESS_PASSWORD}</strong>
              </div>
            </div>
            <button className="primary-button" type="button">
              <KeyRound size={17} />
              Connect app password
            </button>
          </div>
        </section>
      </div>

      <div className="owner-action-strip">
        <button type="button">
          <Copy size={16} />
          Copy selected
        </button>
        <button type="button">
          <Archive size={16} />
          Archive
        </button>
        <button type="button">
          <Send size={16} />
          Test lookup
        </button>
        <span>
          <ShieldCheck size={15} />
          Owner-only config
        </span>
      </div>
    </section>
  )
}

function MessageTable({ messages }: { messages: Message[] }) {
  return (
    <div className="message-table" role="table" aria-label="Alias grouped messages">
      <div className="table-head" role="row">
        <span>Sender</span>
        <span>Matched alias</span>
        <span>Status</span>
        <span>Folder</span>
        <span>Time</span>
        <span />
      </div>
      {messages.map((message) => (
        <article className="message-row" role="row" key={`${message.sender}-${message.subject}`}>
          <div className="sender-cell">
            <span className="sender-avatar">{message.sender.slice(0, 1)}</span>
            <div>
              <strong>{message.sender}</strong>
              <p>{message.subject}</p>
              <small>{message.preview}</small>
            </div>
          </div>
          <span className="alias-chip">{message.alias}</span>
          <span className={`status-chip ${message.status.toLowerCase().replace(' ', '-')}`}>
            {message.status}
          </span>
          <span>{message.folder}</span>
          <span className="time-cell">{message.received}</span>
          <button className="icon-button row-action" type="button" aria-label={`More actions for ${message.subject}`}>
            <MoreHorizontal size={16} />
          </button>
        </article>
      ))}
    </div>
  )
}

export default App
