import { defineEventHandler, readBody } from 'h3'
import { writeFile, readFile } from 'fs/promises'
import { resolve } from 'path'

interface DesignSystemTokens {
  bg: string
  bgElevated: string
  bgElevatedSoft: string
  borderSubtle: string
  accentPrimary: string
  accentSecondary: string
  accentInfo: string
  accentWarning: string
  accentDanger: string
  textPrimary: string
  textSecondary: string
  radiusSm: string
  radiusMd: string
  radiusLg: string
  radiusXl: string
  borderThin: string
  borderBase: string
  borderThick: string
  shadowSoft: string
}

interface SaveTokensBody {
  theme: 'dark' | 'light'
  tokens: {
    dark: DesignSystemTokens
    light: DesignSystemTokens
  }
}

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody<SaveTokensBody>(event)
    
    const cssPath = resolve(process.cwd(), 'app/assets/css/main.css')
    let cssContent = await readFile(cssPath, 'utf-8')
    
    // Update :root default values
    cssContent = updateCSSBlock(cssContent, ':root {', '}', generateRootCSS(body.tokens.dark))
    
    // Update dark theme values
    cssContent = updateCSSBlock(cssContent, ':root[data-theme="dark"] {', '}', generateThemeCSS(body.tokens.dark, 'dark'))
    
    // Update light theme values
    cssContent = updateCSSBlock(cssContent, ':root[data-theme="light"] {', '}', generateThemeCSS(body.tokens.light, 'light'))
    
    await writeFile(cssPath, cssContent, 'utf-8')
    
    return { success: true, message: 'Tokens salvos no código com sucesso!' }
  } catch (error) {
    console.error('Error saving tokens:', error)
    return { success: false, message: 'Erro ao salvar tokens no código.' }
  }
})

function generateRootCSS(tokens: DesignSystemTokens): string {
  return `  /* Default values (Dark Theme) */
  --ds-bg: ${tokens.bg};
  --ds-bg-elevated: ${tokens.bgElevated};
  --ds-bg-elevated-soft: ${tokens.bgElevatedSoft};
  --ds-border-subtle: ${tokens.borderSubtle};
  --ds-accent-primary: ${tokens.accentPrimary};
  --ds-accent-secondary: ${tokens.accentSecondary};
  --ds-accent-info: ${tokens.accentInfo};
  --ds-accent-warning: ${tokens.accentWarning};
  --ds-accent-danger: ${tokens.accentDanger};
  --ds-text-primary: ${tokens.textPrimary};
  --ds-text-secondary: ${tokens.textSecondary};

  /* Radius */
  --ds-radius-sm: ${tokens.radiusSm};
  --ds-radius-md: ${tokens.radiusMd};
  --ds-radius-lg: ${tokens.radiusLg};
  --ds-radius-xl: ${tokens.radiusXl};

  /* Border Width */
  --ds-border-thin: ${tokens.borderThin};
  --ds-border-base: ${tokens.borderBase};
  --ds-border-thick: ${tokens.borderThick};

  /* Shadows */
  --ds-shadow-soft: ${tokens.shadowSoft};

  /* Current theme */
  --ds-current-theme: dark;`
}

function generateThemeCSS(tokens: DesignSystemTokens, theme: 'dark' | 'light'): string {
  return `  --ds-bg: ${tokens.bg};
  --ds-bg-elevated: ${tokens.bgElevated};
  --ds-bg-elevated-soft: ${tokens.bgElevatedSoft};
  --ds-border-subtle: ${tokens.borderSubtle};
  --ds-accent-primary: ${tokens.accentPrimary};
  --ds-accent-secondary: ${tokens.accentSecondary};
  --ds-accent-info: ${tokens.accentInfo};
  --ds-accent-warning: ${tokens.accentWarning};
  --ds-accent-danger: ${tokens.accentDanger};
  --ds-text-primary: ${tokens.textPrimary};
  --ds-text-secondary: ${tokens.textSecondary};
  --ds-current-theme: ${theme};`
}

function updateCSSBlock(css: string, startMarker: string, endMarker: string, newContent: string): string {
  const startIndex = css.indexOf(startMarker)
  if (startIndex === -1) return css
  
  const contentStart = startIndex + startMarker.length
  const endIndex = css.indexOf(endMarker, contentStart)
  if (endIndex === -1) return css
  
  return css.substring(0, contentStart) + '\n' + newContent + '\n' + css.substring(endIndex)
}
