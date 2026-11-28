import {
  siPython,
  siOpenjdk,
  siJavascript,
  siTypescript,
  siC,
  siCplusplus,
  siHtml5,
  siCss3,
  siReact,
  siFastapi,
  siFlask,
  siNodedotjs,
  siPostgresql,
  siMysql,
  siMongodb,
  siSqlite,
  siNumpy,
  siPandas,
  siScikitlearn,
  siTensorflow,
  siKeras,
  siOpencv,
  siGit,
  siGithub,
  siDocker,
  siVite,
  siTailwindcss,
  siJupyter,
  siExpress,
  siStreamlit,
  siPlotly,
  siLeetcode,
  siHackerrank,
} from 'simple-icons'
import { ChartSpline, Code2, KeyRound, MonitorSmartphone, ShieldCheck, Webhook, type LucideIcon } from 'lucide-react'

/* Central tech-icon registry. Brand marks come from simple-icons (CC0);
   a few technologies without brand marks use clean Lucide equivalents.
   Icons render in currentColor so they stay cohesive with the palette. */

const brands: Record<string, { label: string; path: string }> = {
  python: { label: siPython.title, path: siPython.path },
  java: { label: 'Java', path: siOpenjdk.path },
  javascript: { label: siJavascript.title, path: siJavascript.path },
  typescript: { label: siTypescript.title, path: siTypescript.path },
  c: { label: siC.title, path: siC.path },
  cpp: { label: siCplusplus.title, path: siCplusplus.path },
  html: { label: siHtml5.title, path: siHtml5.path },
  css: { label: 'CSS3', path: siCss3.path },
  react: { label: siReact.title, path: siReact.path },
  fastapi: { label: siFastapi.title, path: siFastapi.path },
  flask: { label: siFlask.title, path: siFlask.path },
  nodejs: { label: siNodedotjs.title, path: siNodedotjs.path },
  postgresql: { label: siPostgresql.title, path: siPostgresql.path },
  mysql: { label: siMysql.title, path: siMysql.path },
  mongodb: { label: siMongodb.title, path: siMongodb.path },
  sqlite: { label: siSqlite.title, path: siSqlite.path },
  numpy: { label: siNumpy.title, path: siNumpy.path },
  pandas: { label: siPandas.title, path: siPandas.path },
  sklearn: { label: siScikitlearn.title, path: siScikitlearn.path },
  tensorflow: { label: siTensorflow.title, path: siTensorflow.path },
  keras: { label: siKeras.title, path: siKeras.path },
  opencv: { label: siOpencv.title, path: siOpencv.path },
  git: { label: siGit.title, path: siGit.path },
  github: { label: siGithub.title, path: siGithub.path },
  docker: { label: siDocker.title, path: siDocker.path },
  vite: { label: siVite.title, path: siVite.path },
  tailwind: { label: siTailwindcss.title, path: siTailwindcss.path },
  jupyter: { label: siJupyter.title, path: siJupyter.path },
  express: { label: siExpress.title, path: siExpress.path },
  streamlit: { label: siStreamlit.title, path: siStreamlit.path },
  plotly: { label: siPlotly.title, path: siPlotly.path },
  leetcode: { label: siLeetcode.title, path: siLeetcode.path },
  hackerrank: { label: siHackerrank.title, path: siHackerrank.path },
}

const fallbacks: Record<string, { label: string; Icon: LucideIcon }> = {
  matplotlib: { label: 'Matplotlib', Icon: ChartSpline },
  vscode: { label: 'VS Code', Icon: Code2 },
  responsive: { label: 'Responsive Design', Icon: MonitorSmartphone },
  rest: { label: 'REST APIs', Icon: Webhook },
  jwt: { label: 'JWT Auth', Icon: KeyRound },
  zod: { label: 'Zod Validation', Icon: ShieldCheck },
}

export function techLabel(key: string): string {
  return brands[key]?.label ?? fallbacks[key]?.label ?? key
}

export function TechIcon({ tech, className = 'size-4' }: { tech: string; className?: string }) {
  const brand = brands[tech]
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    )
  }
  const fallback = fallbacks[tech]
  if (fallback) {
    const Icon = fallback.Icon
    return <Icon className={className} aria-hidden="true" />
  }
  return <Code2 className={className} aria-hidden="true" />
}
