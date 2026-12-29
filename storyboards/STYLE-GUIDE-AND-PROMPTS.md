# Storyboard style guide and panel prompts

Used for the two service blueprints. The 31 panels in `img/storyboards/` were generated from these prompts with the Figma connector (gpt-image-2.5-flare). To redo one, paste the style paragraph and that panel's prompt into any image tool and overwrite the file. Generate each panel in ChatGPT (image generation), one conversation per blueprint so the style stays consistent. Save as WebP, 1600x1000, at `img/storyboards/smb/NN.webp` and `img/storyboards/ai/NN.webp`. The pages already point at those paths: drop the files in and the placeholders disappear. The "key moments" pages reuse the same files (marked KEY below), so you only generate each panel once.

## Shared style guide (paste first, in every new conversation)

> Create a series of storyboard panels in one consistent editorial illustration style. Flat vector look with confident 2px near-black outlines (#14110f), simple rounded shapes, no gradients, no photorealism, no 3D. Warm off-white background (#FAF7F0). Limited palette: near-black, warm grey, one bright yellow accent (#FFD23C), one soft blue (#6FC3FF), and a muted red (#FF7A7A) used only for problems. Landscape 16:10. Characters are friendly and simplified: round heads, dot eyes, minimal faces, varied skin tones, same outfit and hairstyle in every panel. Screens show abstract UI shapes only. Absolutely no readable text, letters, numbers, logos or brand marks anywhere in the image. Generous empty space at the edges. Keep exactly this look for every panel I send next, and reply only with the image.

## Characters

- **SMB blueprint:** Maya, bakery owner, 40s, curly dark hair, yellow apron over a grey top. Jo, her employee, short hair, blue apron. Setting: a small bakery counter with a laptop.
- **AI assistant blueprint:** Sam, 30s, short hair, blue jacket. The assistant is a small rounded-square glyph with two dot eyes (not a humanoid robot), yellow. Specialist agents are smaller versions of the same glyph in grey. Contacts and support staff are simple figures in grey.

After the style paragraph, give the character line, then the panel scene. Prefix each panel prompt with: "Panel NN. Same style and characters as before."

## Panels

### SMB onboarding blueprint

- **01** · phase 1 · Compares plans · `img/storyboards/smb/01.webp`
  Prompt: Maya, owner of a small bakery, at a laptop at the shop counter comparing three pricing cards; she looks puzzled, a sticky note says 'which one?'.
- **02** · phase 1 · Picks a plan and creates an account · KEY · `img/storyboards/smb/02.webp`
  Prompt: Close on Maya's hands on the laptop clicking a sign-up form; a small welcome envelope icon floats above the screen.
- **03** · phase 1 · Welcome email arrives · `img/storyboards/smb/03.webp`
  Prompt: Maya's phone on the counter showing a plain welcome email with a big question mark where 'what happens next' should be.
- **04** · phase 2 · Enters business details · `img/storyboards/smb/04.webp`
  Prompt: Maya typing into a long business-details form, a stack of paperwork beside the laptop.
- **05** · phase 2 · Uploads documents · `img/storyboards/smb/05.webp`
  Prompt: Maya photographing a document with her phone and uploading it; progress bar half full.
- **06** · phase 2 · Waits on verification · KEY · `img/storyboards/smb/06.webp`
  Prompt: Maya glancing at the wall clock with a status banner reading 'in review' on the laptop; behind her the shop queue grows. Her face shows uncertainty about how long.
- **07** · phase 3 · Imports existing records · KEY · `img/storyboards/smb/07.webp`
  Prompt: Maya dragging a spreadsheet file toward an import box; a small red warning triangle appears at the edge.
- **08** · phase 3 · Invites a colleague · `img/storyboards/smb/08.webp`
  Prompt: Maya and her employee Jo at the counter, Maya pointing at the laptop while Jo types an email address.
- **09** · phase 3 · Picks settings · `img/storyboards/smb/09.webp`
  Prompt: Maya ticking items on a setup checklist; some items repeat info she already gave (shown as duplicated fields).
- **10** · phase 4 · Looks for a first result · `img/storyboards/smb/10.webp`
  Prompt: Maya scanning an almost empty dashboard, head tilted, searching for something useful.
- **11** · phase 4 · Checks the result against what she knows · KEY · `img/storyboards/smb/11.webp`
  Prompt: Maya holds her paper sales book beside the laptop, comparing numbers on the dashboard chart with a satisfied but careful look.
- **12** · phase 5 · Hits a snag · `img/storyboards/smb/12.webp`
  Prompt: Maya frowning at an error message on the laptop, hand on her forehead, late evening light.
- **13** · phase 5 · Searches the help center · `img/storyboards/smb/13.webp`
  Prompt: Maya on the laptop scrolling a long list of help articles, none obviously right.
- **14** · phase 5 · Contacts support and repeats her story · KEY · `img/storyboards/smb/14.webp`
  Prompt: Maya on a chat window explaining the problem again to a second support agent; a speech bubble stack shows the same story twice.
- **15** · phase 6 · Uses the service weekly · `img/storyboards/smb/15.webp`
  Prompt: Maya on a calm Monday morning with coffee, glancing at the dashboard on a tablet, relaxed.
- **16** · phase 6 · Adds teammates · `img/storyboards/smb/16.webp`
  Prompt: Maya, Jo and a third employee gathered around one screen.
- **17** · phase 6 · Considers upgrading · `img/storyboards/smb/17.webp`
  Prompt: Maya at the counter thoughtfully looking at a plan comparison on her phone; a small 'owner' badge hovers over her account icon.

### Personal AI assistant blueprint

- **01** · phase 1 · Connects accounts · `img/storyboards/ai/01.webp`
  Prompt: Sam at a desk connecting calendar, inbox and files; three simple app tiles link to a small rounded-square assistant glyph.
- **02** · phase 1 · Chooses what it may see and do · KEY · `img/storyboards/ai/02.webp`
  Prompt: Sam looking at a permission card with 'it can' and 'it cannot' columns, thumb over a toggle.
- **03** · phase 1 · Sets preferences · `img/storyboards/ai/03.webp`
  Prompt: Sam sliding a few preference dials (tone, how often to ask) on a phone.
- **04** · phase 2 · Asks in plain language, often vaguely · KEY · `img/storyboards/ai/04.webp`
  Prompt: Sam walking down a street speaking to his phone, thought bubble full of fuzzy squiggles for the vague request; the assistant glyph listens.
- **05** · phase 3 · Waits while the agent works · `img/storyboards/ai/05.webp`
  Prompt: Sam having lunch, phone face-up showing a slim progress line; several small specialist glyphs work in a faint cloud above.
- **06** · phase 3 · Answers a blocking question · `img/storyboards/ai/06.webp`
  Prompt: Sam's phone showing one short question from the assistant with two big choice buttons; Sam taps one.
- **07** · phase 4 · Reads the summary · `img/storyboards/ai/07.webp`
  Prompt: Sam on a train reading a short summary card with source links and a visible 'Undo' button.
- **08** · phase 4 · Approves, edits or rejects · KEY · `img/storyboards/ai/08.webp`
  Prompt: Sam's thumb choosing between three buttons (approve, edit, reject); a stack of approvals waits behind, hinting at fatigue.
- **09** · phase 5 · Receives replies from contacts · `img/storyboards/ai/09.webp`
  Prompt: Sam's phone showing a reply from a contact; a tiny 'sent by an assistant' tag is visible on the earlier message.
- **10** · phase 5 · Steps in on a sensitive thread · KEY · `img/storyboards/ai/10.webp`
  Prompt: Sam taking over a message thread himself, the assistant glyph stepping back to the side.
- **11** · phase 6 · Notices a mistake · `img/storyboards/ai/11.webp`
  Prompt: Sam staring at a calendar showing a double-booked meeting, startled.
- **12** · phase 6 · Undoes it · KEY · `img/storyboards/ai/12.webp`
  Prompt: Sam's finger pressing a large undo button; the double booking dissolves.
- **13** · phase 6 · Contacts support · `img/storyboards/ai/13.webp`
  Prompt: Sam on a support chat, a human agent on the other side can see a clear timeline of what the assistant did.
- **14** · phase 6 · Restores trust · `img/storyboards/ai/14.webp`
  Prompt: Sam relaxed again, the assistant glyph showing a small shield with a check; the permissions card now has a tighter limit.

### Gifty AI-forward case study blueprint (Claude artifact)

Nine panels, one per customer step, in `img/storyboards/gifty-blueprint/NN.webp` (1536x1024), generated with the Figma connector (gpt-image-2.5-flare) from the shared style guide above. Characters: Ana, the sender (30s, dark bob, yellow jacket) in 01-05; Ben, the recipient (20s, curly short hair, blue hoodie) in 06-09.

- **01** Choose gift: Ana on a phone choosing a gift; a coin glyph and an amount slider on screen.
- **02** Who is it for: Ana typing a recipient name and email into two empty fields.
- **03** Personalise: Ana choosing an occasion icon, writing a short message and previewing the gift card on a laptop.
- **04** Sign in and fund: Ana signing in with a key icon, then paying; a coin travels into a gift box with a spinner.
- **05** Deliver: Ana choosing between send by email and share a link; a paper plane flies off.
- **06** Recipient previews: Ben taps a link and sees a gift preview card, curious and a little unsure.
- **07** Recipient opens: Ben signs in; a key and matching envelope check bind the gift box to his profile.
- **08** Wait and learn: Ben with a sealed, padlocked gift box and calendar glyph, watching a short lesson video.
- **09** Claim and use: Ben taps claim; a coin moves from the opened box into his balance wallet with a withdraw arrow.
