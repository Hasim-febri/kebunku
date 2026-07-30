import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { seasonFormSchema, useSeason } from '@/hooks/useSeason'
import type { SeasonFormValues } from '@/hooks/useSeason'
import { PageHeader } from '@/components/PageHeader'
import { FormField } from '@/components/FormField'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { DatePicker } from '@/components/DatePicker'
import { Button } from '@/components/ui/button'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'

const statusOptions = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

export function SeasonEdit() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { season, updateSeason } = useSeason(id)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SeasonFormValues>({
    resolver: zodResolver(seasonFormSchema),
    values: season
      ? {
          name: season.name,
          commodity: season.commodity,
          plantingDate: season.plantingDate,
          estimatedHarvest: season.estimatedHarvest,
          landArea: season.landArea,
          description: season.description,
          status: season.status,
        }
      : undefined,
  })

  if (!season) {
    return (
      <div>
        <PageHeader title="Edit Season" />
        <div className="px-4">
          <LoadingSkeleton variant="text" count={6} />
        </div>
      </div>
    )
  }

  const onSubmit = async (data: SeasonFormValues) => {
    await updateSeason(id!, data)
    navigate('/season')
  }

  return (
    <div>
      <PageHeader
        title="Edit Season"
        action={
          <button type="button" onClick={() => navigate('/season')} className="p-1 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-5" />
          </button>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 px-4 pb-6">
        <FormField label="Season Name" required error={errors.name?.message}>
          <Input {...register('name')} />
        </FormField>

        <FormField label="Commodity" required error={errors.commodity?.message}>
          <Input {...register('commodity')} />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Planting Date" required error={errors.plantingDate?.message}>
            <DatePicker {...register('plantingDate')} />
          </FormField>
          <FormField label="Harvest Date" required error={errors.estimatedHarvest?.message}>
            <DatePicker {...register('estimatedHarvest')} />
          </FormField>
        </div>

        <FormField label="Land Area (ha)" required error={errors.landArea?.message}>
          <Input {...register('landArea')} type="number" step="0.1" />
        </FormField>

        <FormField label="Status" error={errors.status?.message}>
          <Select {...register('status')} options={statusOptions} />
        </FormField>

        <FormField label="Description" error={errors.description?.message}>
          <Textarea {...register('description')} rows={3} />
        </FormField>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" size="lg" className="flex-1" onClick={() => navigate('/season')}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="lg" className="flex-1" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  )
}
