import { getCourses } from '@/actions/catalogue'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AcademyPage() {
    const { data: courses } = await getCourses()

    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-[#43334C] to-[#E83C91] py-20">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="container relative z-10 mx-auto px-4 text-center text-white">
                    <div className="mb-4 inline-block rounded-full bg-white/20 px-6 py-2 text-sm font-medium backdrop-blur-sm">
                        Professional Training
                    </div>
                    <h1 className="mb-4 text-5xl font-bold">7 Steps Academy</h1>
                    <p className="mx-auto max-w-2xl text-xl opacity-95">
                        Transform your passion into a profession with industry-leading cosmetology courses
                    </p>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-4xl font-bold text-neutral-900">Our Courses</h2>
                        <p className="mx-auto max-w-2xl text-lg text-neutral-600">
                            Comprehensive training programs designed to make you industry-ready
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {courses?.map((course) => (
                            <div
                                key={course.id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl"
                            >
                                <div className="relative h-48 bg-gradient-to-br from-[#FF8FB7] to-[#E83C91]">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white">
                                            <div className="mb-2 text-6xl">🎓</div>
                                            {course.duration && (
                                                <div className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur-sm">
                                                    {course.duration}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="mb-3 text-xl font-bold text-neutral-900">
                                        {course.name}
                                    </h3>

                                    {course.description && (
                                        <p className="mb-4 text-neutral-600">{course.description}</p>
                                    )}

                                    <div className="mb-4 flex items-center justify-between border-t border-neutral-200 pt-4">
                                        <span className="text-sm font-medium text-neutral-600">Course Fee</span>
                                        <span className="text-2xl font-bold text-[#E83C91]">
                                            ₹{course.price}
                                        </span>
                                    </div>

                                    <button className="w-full rounded-full border-2 border-[#E83C91] bg-transparent px-6 py-3 font-semibold text-[#E83C91] transition-all hover:bg-[#E83C91] hover:text-white">
                                        Enquire Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-[#43334C] to-[#E83C91] py-16">
                <div className="container mx-auto px-4 text-center text-white">
                    <h2 className="mb-4 text-4xl font-bold">Ready to Start Your Journey?</h2>
                    <p className="mb-8 text-xl opacity-95">
                        Contact us today for a free consultation and course details
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="rounded-full bg-white px-8 py-4 font-semibold text-[#E83C91] transition-all hover:bg-neutral-100">
                            Download Brochure
                        </button>
                        <Link
                            href="tel:+919876543210"
                            className="rounded-full border-2 border-white bg-transparent px-8 py-4 font-semibold text-white transition-all hover:bg-white hover:text-[#E83C91]"
                        >
                            Call Us Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
