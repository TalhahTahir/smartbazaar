import { useEffect, useState } from 'react'
import { getHealth } from '../api/client'

export const Home = () => {
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState(null);
    const [data, setData] = useState(null)

    useEffect(() => {
        const api = async () => {
            try {
                const res = await getHealth();
                setData(res)
            } catch (e) {
                setErr(e.message)
            } finally {
                setLoading(false)
            }
        }

        api();
    }, [])
    return (
        <div>
            <h1>Smart Bazaar</h1>
            <p>Local grocery marketplace</p>
            {
                loading && (
                    <p>Checking API...</p>
                )
            }
            {
                !loading && err && (
                    <p>API error: {err}</p>
                )
            }
            {
                !loading && !err && data && (
                    <>
                        <p>status: {data.status}</p>
                        <p>DB: {data.db}</p>
                    </>

                )
            }

        </div>
    )
}
