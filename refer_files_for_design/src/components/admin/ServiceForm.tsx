'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createService, updateService } from '@/actions/services'
import { Service } from '@prisma/client'
import { ArrowLeft } from 'lucide-react'
import { Loader } from "@/components/ui/loader"
import Link from 'next/link'

interface ServiceFormProps {
    service?: Service
}

export function ServiceForm({ service }: ServiceFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.currentTarget)
        const data = {
            name: formData.get('name') as string,
            // category: formData.get('category') as any, // Removed
            description: formData.get('description') as string,
            price: Number(formData.get('price')),
            duration: Number(formData.get('duration')),
            // imageUrl: formData.get('imageUrl') as string, // Removed
            active: formData.get('active') === 'on'
        }

        try {
            if (service) {
                await updateService(service.id, data as any)
            } else {
                await createService(data as any)
            }
            router.push('/admin/services')
            router.refresh()
        } catch (err) {
            setError('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <Link href="/admin/services" className="text-neutral-500 hover:text-neutral-900 flex items-center gap-2 mb-4">
                    <ArrowLeft size={16} />
                    Back to Services
                </Link>
                <h1 className="text-3xl font-bold text-neutral-900">
                    {service ? 'Edit Service' : 'New Service'}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-neutral-700">Service Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        defaultValue={service?.name}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all"
                        placeholder="e.g. Laser Hair Removal"
                    />
                </div>

                {/* Category selection removed temporarily as it requires fetching subcategories. 
                    TODO: Implement Subcategory selector 
                */}
                {/* <div className="space-y-2">
                    <label htmlFor="category" className="text-sm font-medium text-neutral-700">Category</label>
                    <select
                        name="category"
                        id="category"
                        
                        defaultValue={'DEFAULT'}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all bg-white"
                    >
                        <option value="DEFAULT" disabled>Select Category</option>
                    </select>
                </div> */}

                <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium text-neutral-700">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows={4}
                        defaultValue={service?.description || ''}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all"
                        placeholder="Describe the service..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="price" className="text-sm font-medium text-neutral-700">Price (₹)</label>
                        <input
                            type="number"
                            name="price"
                            id="price"
                            required
                            min="0"
                            defaultValue={service ? Number(service.price) : ''}
                            className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="duration" className="text-sm font-medium text-neutral-700">Duration (mins)</label>
                        <input
                            type="number"
                            name="duration"
                            id="duration"
                            required
                            min="0"
                            defaultValue={service?.duration}
                            className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Image URL removed as it is not in schema currently */}
                {/* <div className="space-y-2">
                    <label htmlFor="imageUrl" className="text-sm font-medium text-neutral-700">Image URL</label>
                    <input
                        type="url"
                        name="imageUrl"
                        id="imageUrl"
                        defaultValue={service?.imageUrl || ''}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-[#8b2457] focus:border-transparent outline-none transition-all"
                        placeholder="https://..."
                    />
                </div> */}

                <div className="flex items-center gap-3 pt-2">
                    <input
                        type="checkbox"
                        name="active"
                        id="active"
                        defaultChecked={service?.active ?? true}
                        className="w-5 h-5 rounded border-neutral-300 text-[#8b2457] focus:ring-[#8b2457]"
                    />
                    <label htmlFor="active" className="text-sm font-medium text-neutral-700">Active (Visible to customers)</label>
                </div>

                {error && (
                    <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                        {error}
                    </div>
                )}

                <div className="pt-4 border-t border-neutral-100 flex justify-end gap-4">
                    <Link
                        href="/admin/services"
                        className="px-6 py-2 rounded-lg border border-neutral-200 text-neutral-600 font-medium hover:bg-neutral-50 transition-colors"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 rounded-lg bg-neutral-900 text-white font-medium hover:bg-[#8b2457] disabled:opacity-50 transition-colors flex items-center gap-2"
                    >
                        {loading && <Loader size="sm" className="w-4 h-4" />}
                        {service ? 'Update Service' : 'Create Service'}
                    </button>
                </div>
            </form>
        </div>
    )
}
