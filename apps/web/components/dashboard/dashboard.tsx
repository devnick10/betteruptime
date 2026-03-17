'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardHeader } from './dashboard-header'
import { WebsiteTable } from './website-table'
import { AddWebsiteModal } from './add-website-modal'
import { api } from '@/lib/axios'
import { Website } from '../types'

export default function Dashboard() {
    const router = useRouter()
    const [websites, setWebsites] = useState<Website[]>([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function getWebsites() {
            setIsLoading(true);
            try {
                const response = await api.get('/websites');
                setWebsites(response.data.websites);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        }
        setInterval(getWebsites, 3 * 60 * 1000);
        getWebsites()
    }, [])

    const handleAddWebsite = async (url: string) => {
        try {
            await api.post('/websites', { url })
        } catch (error) {
            console.error(error);
        }
    }

    const handleDeleteWebsite = (id: string) => {
        setWebsites(websites.filter(w => w.id !== id))
    }


    const handleSelectWebsite = (id: string) => {
        router.push(`/website/${id}`)
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <DashboardHeader
                websiteCount={websites.length}
                onAddClick={() => setIsModalOpen(true)}
            />
            <div className="container mx-auto px-4 py-8">
                <WebsiteTable
                    websites={websites}
                    onDelete={handleDeleteWebsite}
                    onSelectWebsite={handleSelectWebsite}
                />
            </div>
            <AddWebsiteModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddWebsite}
            />
        </main>
    )
}
