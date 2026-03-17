import { Button } from '@/components/ui/button'
import { Plus, Activity } from 'lucide-react'

interface DashboardHeaderProps {
  websiteCount: number
  onAddClick: () => void
}

export function DashboardHeader({
  websiteCount,
  onAddClick,
}: DashboardHeaderProps) {
  return (
    <header className="border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-linear-to-br from-emerald-500 to-teal-600">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Uptime Monitor
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Track {websiteCount} website{websiteCount !== 1 ? 's' : 'tracking'}
              </p>
            </div>
          </div>
          <Button
            onClick={onAddClick}
            className="bg-linear-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Website
          </Button>
        </div>
      </div>
    </header>
  )
}
