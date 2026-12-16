'use client'

import { useTranslate } from './hooks'
import { type TranslationPaths } from './translations'

type OwnProps = {
    path: TranslationPaths
}

export const Translation = ({ path }: OwnProps) => {
    const t = useTranslate()

    if (!path) return null

    // TranslationPaths are dot-separated keys of the translations object
    const result = path
        .split('.')
        .reduce<unknown>(
            (obj, key) => (obj as Record<string, unknown> | undefined)?.[key],
            t
        )

    return typeof result === 'string' && result !== '' ? result : null
}
