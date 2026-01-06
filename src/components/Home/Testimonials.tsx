import React, { useState } from 'react';
import { StarIcon, ChatBubbleLeftRightIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: 'Maria Rodriguez',
            role: 'Church Member for 5 years',
            content: 'This church has truly been a blessing to my family. The community support during difficult times was incredible.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop'
        },
        {
            name: 'James Wilson',
            role: 'New Believer',
            content: 'As someone new to faith, I found the teachings incredibly accessible and the community so welcoming.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
        },
        {
            name: 'The Johnson Family',
            role: 'Active Members',
            content: 'Our children love the youth programs, and we appreciate the strong family values taught here.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=100&h=100&fit=crop'
        },
        {
            name: 'Dr. Sarah Chen',
            role: 'Volunteer Leader',
            content: 'The outreach programs have made a real difference in our community. Proud to be part of this mission.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
        },
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const testimonial = testimonials[currentIndex];

    return (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-8">
                <ChatBubbleLeftRightIcon className="h-8 w-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">What People Say</h2>
            </div>

            <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <div className="flex items-center mb-6">
                        <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="h-16 w-16 rounded-full object-cover border-4 border-purple-100"
                        />
                        <div className="ml-4">
                            <h3 className="font-bold text-xl text-gray-800">{testimonial.name}</h3>
                            <p className="text-gray-600">{testimonial.role}</p>
                            <div className="flex mt-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -top-4 -left-4 text-purple-200">
                            <ChatBubbleLeftRightIcon className="h-8 w-8" />
                        </div>
                        <p className="text-gray-700 text-lg italic pl-4">
                            "{testimonial.content}"
                        </p>
                    </div>
                </div>

                <div className="flex justify-center mt-8 space-x-4">
                    <button
                        onClick={prevTestimonial}
                        className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
                        type="button"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
                    </button>

                    <div className="flex items-center space-x-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                type="button"
                                aria-label={`Go to testimonial ${index + 1}`}
                                className={`h-3 w-3 rounded-full transition-all ${index === currentIndex
                                    ? 'bg-purple-600 w-6'
                                    : 'bg-purple-200 hover:bg-purple-300'
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
                        type="button"
                        aria-label="Next testimonial"
                    >
                        <ChevronRightIcon className="h-6 w-6 text-gray-600" />
                    </button>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {testimonials.map((test, index) => (
                    <div
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`text-center cursor-pointer transition-all ${index === currentIndex ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                            }`}
                    >
                        <img
                            src={test.image}
                            alt={test.name}
                            className="h-12 w-12 rounded-full mx-auto object-cover border-2 border-white shadow"
                        />
                        <p className="text-sm font-medium mt-2 truncate">{test.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;