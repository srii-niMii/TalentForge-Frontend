import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../api/axios";
import Navbar from "../../components/layout/Navbar";

export default function CandidateApplication() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        loadApplication();

    }, [id]);


    const loadApplication = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await axiosInstance.get(
                `/candidates/application/${id}`
            );

            setApplication(response.data);

        }
        catch (error) {

            console.error(
                "Failed to load application:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load application."
            );

        }
        finally {

            setLoading(false);

        }
    };


    const getStageClass = (stage) => {

        if (application?.currentStage === stage) {

            return `
                bg-violet-600
                border-violet-500
                text-white
            `;

        }

        return `
            bg-[#111827]
            border-slate-700
            text-slate-500
        `;
    };


    return (

        <div className="
            min-h-screen
            bg-[#070B14]
        ">

            <Navbar />

            <main className="
                max-w-5xl
                mx-auto
                px-6
                py-10
            ">

                <button
                    type="button"
                    onClick={() =>
                        navigate("/candidate/applications")
                    }
                    className="
                        text-violet-400
                        hover:text-violet-300
                        mb-6
                    "
                >
                    ← Back to Applications
                </button>


                {loading && (

                    <div className="
                        bg-[#0B1220]
                        rounded-2xl
                        p-10
                        text-center
                        text-slate-400
                    ">
                        Loading application...
                    </div>

                )}


                {!loading && error && (

                    <div className="
                        bg-red-500/10
                        border
                        border-red-500/30
                        text-red-400
                        rounded-xl
                        p-5
                    ">
                        {error}
                    </div>

                )}


                {!loading &&
                    !error &&
                    application && (

                    <>

                        {/* Job Information */}

                        <div className="
                            bg-[#0B1220]
                            border
                            border-slate-800
                            rounded-2xl
                            p-8
                        ">

                            <div className="
                                flex
                                flex-col
                                md:flex-row
                                md:justify-between
                                md:items-start
                                gap-5
                            ">

                                <div>

                                    <p className="
                                        text-violet-400
                                        uppercase
                                        tracking-widest
                                        text-sm
                                        font-semibold
                                    ">
                                        Application
                                    </p>

                                    <h1 className="
                                        text-3xl
                                        font-bold
                                        text-white
                                        mt-2
                                    ">
                                        {application.job?.title}
                                    </h1>

                                    <p className="
                                        text-slate-400
                                        mt-2
                                    ">
                                        {application.job?.department}
                                    </p>

                                </div>


                                <span className="
                                    bg-violet-500/10
                                    border
                                    border-violet-500/20
                                    text-violet-400
                                    px-4
                                    py-2
                                    rounded-full
                                    text-sm
                                    font-semibold
                                ">
                                    {application.currentStage}
                                </span>

                            </div>


                            <div className="mt-8">

                                <h2 className="
                                    text-lg
                                    font-semibold
                                    text-white
                                ">
                                    Job Description
                                </h2>

                                <p className="
                                    text-slate-400
                                    mt-3
                                    leading-7
                                ">
                                    {application.job?.description}
                                </p>

                            </div>


                            <div className="
                                mt-8
                                pt-6
                                border-t
                                border-slate-800
                            ">

                                <p className="
                                    text-sm
                                    text-slate-500
                                ">
                                    Applied on
                                </p>

                                <p className="
                                    text-slate-300
                                    mt-1
                                ">
                                    {application.createdAt
                                        ? new Date(
                                            application.createdAt
                                        ).toLocaleDateString()
                                        : "N/A"
                                    }
                                </p>

                            </div>

                        </div>


                        {/* Application Progress */}

                        <div className="
                            bg-[#0B1220]
                            border
                            border-slate-800
                            rounded-2xl
                            p-8
                            mt-6
                        ">

                            <h2 className="
                                text-xl
                                font-semibold
                                text-white
                            ">
                                Application Progress
                            </h2>

                            <p className="
                                text-slate-400
                                mt-2
                            ">
                                Track the current stage of your application.
                            </p>


                            <div className="
                                grid
                                grid-cols-2
                                md:grid-cols-5
                                gap-3
                                mt-8
                            ">

                                {[
                                    "APPLIED",
                                    "SCREENING",
                                    "INTERVIEW",
                                    "OFFER",
                                    "HIRED"
                                ].map((stage) => (

                                    <div
                                        key={stage}
                                        className={`
                                            border
                                            rounded-xl
                                            px-4
                                            py-4
                                            text-center
                                            text-sm
                                            font-medium
                                            transition
                                            ${getStageClass(stage)}
                                        `}
                                    >
                                        {stage}
                                    </div>

                                ))}

                            </div>


                            {application.currentStage === "REJECTED" && (

                                <div className="
                                    mt-6
                                    bg-red-500/10
                                    border
                                    border-red-500/20
                                    text-red-400
                                    rounded-xl
                                    p-4
                                ">
                                    Your application was not selected
                                    for this position.
                                </div>

                            )}

                        </div>


                        {/* Candidate Information */}

                        <div className="
                            bg-[#0B1220]
                            border
                            border-slate-800
                            rounded-2xl
                            p-8
                            mt-6
                        ">

                            <h2 className="
                                text-xl
                                font-semibold
                                text-white
                            ">
                                Your Information
                            </h2>


                            <div className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                gap-6
                                mt-6
                            ">

                                <div>

                                    <p className="
                                        text-sm
                                        text-slate-500
                                    ">
                                        Name
                                    </p>

                                    <p className="
                                        text-white
                                        mt-1
                                    ">
                                        {application.name}
                                    </p>

                                </div>


                                <div>

                                    <p className="
                                        text-sm
                                        text-slate-500
                                    ">
                                        Email
                                    </p>

                                    <p className="
                                        text-white
                                        mt-1
                                    ">
                                        {application.email}
                                    </p>

                                </div>


                                <div>

                                    <p className="
                                        text-sm
                                        text-slate-500
                                    ">
                                        Phone
                                    </p>

                                    <p className="
                                        text-white
                                        mt-1
                                    ">
                                        {application.phone || "Not provided"}
                                    </p>

                                </div>


                                <div>

                                    <p className="
                                        text-sm
                                        text-slate-500
                                    ">
                                        Source
                                    </p>

                                    <p className="
                                        text-white
                                        mt-1
                                    ">
                                        {application.source || "Direct application"}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </>

                )}

            </main>

        </div>

    );
}