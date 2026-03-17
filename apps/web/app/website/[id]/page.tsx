'use client'

import { UptimeChart } from '@/components/dashboard/uptime-chart'
import type { Website } from '@/components/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/axios'
import { format } from 'date-fns'
import { AlertCircle, ArrowLeft, Calendar, CheckCircle2, Trash2 } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function WebsiteDetail() {
  const router = useRouter()
  const params = useParams()
  const websiteId = params.id as string

  const [website, setWebsite] = useState<Website | null>(null)
  const [uptime, setUptime] = useState<{ date: string; uptime: number }[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const lastDay = uptime[uptime.length - 1]

  const status =
    !lastDay
      ? 'Checking'
      : lastDay.uptime > 0
      ? 'Up'
      : 'Down'

  const uptimePercentage =
    uptime.length > 0
      ? (
          uptime.reduce((sum, d) => sum + d.uptime, 0) / uptime.length
        ).toFixed(2)
      : '0.00'

  useEffect(() => {
    async function getWebsiteStatus() {
      setIsLoading(true)
      try {
        const response = await api.get(`/websites/status/${websiteId}?range=30`)
        setWebsite(response.data.website)
        setUptime(response.data.uptime || [])
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    if (websiteId) getWebsiteStatus()
  }, [websiteId])

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this website?')) {
      const stored = localStorage.getItem('websites')
      if (stored) {
        const websites: Website[] = JSON.parse(stored)
        const updated = websites.filter(w => w.id !== website?.id)
        localStorage.setItem('websites', JSON.stringify(updated))
      }
      router.push('/')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading website details...</p>
        </div>
      </div>
    )
  }

  if (!website) {
    return (
      <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="outline"
            onClick={() => router.push('/')}
            className="mb-8 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-900">
            <CardContent className="pt-12 pb-12">
              <div className="text-center">
                <AlertCircle className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  Website not found
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  The website you are looking for does not exist.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.back()}
              className="gap-2 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <div className="flex items-center gap-3">
              <div
                className={`p-3 rounded-full ${
                  status === 'Up'
                    ? 'bg-emerald-100 dark:bg-emerald-900'
                    : status === 'Down'
                    ? 'bg-red-100 dark:bg-red-900'
                    : 'bg-yellow-100 dark:bg-yellow-900'
                }`}
              >
                {status === 'Up' ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                )}
              </div>

              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  {website.url}
                </h1>
                <p
                  className={`text-sm font-semibold mt-1 ${
                    status === 'Up'
                      ? 'text-emerald-600'
                      : status === 'Down'
                      ? 'text-red-600'
                      : 'text-yellow-600'
                  }`}
                >
                  {status === 'Up'
                    ? '● Online'
                    : status === 'Down'
                    ? '● Offline'
                    : '● Checking'}
                </p>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            className="text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 gap-2"
          >
            <Trash2 className="w-5 h-5" />
            Delete
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Chart */}
          <div className="lg:col-span-2 space-y-6">
            <UptimeChart data={uptime} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            <Card className="border-0 shadow-lg bg-background dark:bg-background">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-bold">Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide">Website URL</p>
                  <p className="text-sm text-blue-600 break-all">{website.url}</p>
                </div>

                <div className="border-t pt-5">
                  <p className="text-xs font-bold uppercase tracking-wide">Added Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <p className="text-sm">
                      {format(new Date(website.createdAt), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-5">
                  <p className="text-xs font-bold uppercase tracking-wide">Website ID</p>
                  <p className="text-xs font-mono break-all bg-background/50 p-2 rounded-md">
                    {website.id}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-background">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-foreground font-bold">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between p-3 bg-background rounded-lg">
                  <span>Status</span>
                  <span>{status}</span>
                </div>
                <div className="flex justify-between p-3 bg-background rounded-lg">
                  <span>Uptime</span>
                  <span>{uptimePercentage}%</span>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </main>
  )
}