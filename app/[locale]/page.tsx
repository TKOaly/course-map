'use client'

import { degrees } from '@/data'
import { selectedDegreeAtom } from '@/lib/state'
import { useAtomValue } from 'jotai'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Redirects to a default value, as user has navigated to the root of the app.
 *
 * The selected degree is persisted in localStorage, so the redirect has to
 * happen in the browser: a redirect during (pre)rendering would always point to
 * the default degree.
 */
const Landing = () => {
    const { degree, structure } = useAtomValue(selectedDegreeAtom)
    const router = useRouter()

    useEffect(() => {
        router.replace(
            `/${degree}/${structure ?? Object.keys(degrees[degree].structures)[0]}`
        )
    }, [router, degree, structure])

    return null
}

export default Landing
