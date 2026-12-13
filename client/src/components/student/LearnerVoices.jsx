import { assets, dummyLearnerVoices } from "../../assets/assets";
import React from "react";

const LearnerVoices = () => {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-12">
      {/* Heading */}
      <div className="mx-auto max-w-3xl pb-14 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          What Students{" "}
          <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
            Say
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
          Discover what our students think about Hiru Learn. Read their
          experiences, explore their success stories, and see how our courses
          help learners build new skills and achieve their career goals.
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-green-500"></div>
      </div>

      {/* Learner Voice Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dummyLearnerVoices.map((learnerVoices, index) => (
          <div
            key={index}
            className="group rounded-2xl border border-green-400 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl hover:shadow-green-100/50"
          >
            <div className="flex items-center gap-4">
              <img
                src={learnerVoices.image}
                alt={learnerVoices.name}
                className="h-14 w-14 rounded-full border-2 border-gray-800 object-cover"
              />

              <div>
                <h1 className="text-base font-bold text-gray-900">
                  {learnerVoices.name}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  {learnerVoices.role}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-gray-800  pt-5">
              <div className="mb-4 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <img
                    className="h-5 w-5 object-contain"
                    key={i}
                    src={
                      i < Math.floor(learnerVoices.rating)
                        ? assets.star
                        : assets.star_blank
                    }
                    alt=""
                  />
                ))}

                <span className="ml-2 text-sm font-semibold text-gray-700">
                  {learnerVoices.rating}/5
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-600">
                "{learnerVoices.feedback}"
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-green-600">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Hiru Learn Student
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearnerVoices;
