import { useState } from "react";
import axiosInstance from "../../api/axios";

export default function ResumeUpload({ candidateId, onUploadSuccess }) {

    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        setError("");
        setSuccess("");

        if (!selectedFile) {
            setFile(null);
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Only PDF, DOC, and DOCX files are allowed.");
            setFile(null);
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Resume must be smaller than 5 MB.");
            setFile(null);
            return;
        }
        

        setFile(selectedFile);
    };


    const handleUpload = async () => {

        if (!file) {
            setError("Please select a resume.");
            return;
        }

        try {

            setUploading(true);
            setError("");
            setSuccess("");

            const formData = new FormData();

            formData.append("file", file);

            const response = await axiosInstance.post(
                `/candidates/${candidateId}/resume`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            setSuccess("Resume uploaded successfully.");

            setFile(null);

            if (onUploadSuccess) {
                onUploadSuccess(response.data);
            }

        }
        catch (error) {

            console.error(
                "Resume upload failed:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to upload resume."
            );

        }
        finally {

            setUploading(false);

        }
    };


    return (

        <div className="
            bg-[#0B1220]
            border
            border-slate-800
            rounded-2xl
            p-6
        ">

            <h2 className="
                text-xl
                font-semibold
                text-white
            ">
                Resume
            </h2>

            <p className="
                text-slate-400
                text-sm
                mt-2
            ">
                Upload your latest resume.
                PDF, DOC, or DOCX up to 5 MB.
            </p>


            {error && (

                <div className="
                    mt-4
                    bg-red-500/10
                    border
                    border-red-500/30
                    text-red-400
                    rounded-lg
                    p-3
                    text-sm
                ">
                    {error}
                </div>

            )}


            {success && (

                <div className="
                    mt-4
                    bg-green-500/10
                    border
                    border-green-500/30
                    text-green-400
                    rounded-lg
                    p-3
                    text-sm
                ">
                    {success}
                </div>

            )}


            <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="
                    mt-5
                    w-full
                    text-sm
                    text-slate-400
                    file:mr-4
                    file:py-2
                    file:px-4
                    file:rounded-lg
                    file:border-0
                    file:bg-violet-600
                    file:text-white
                    file:font-medium
                    hover:file:bg-violet-700
                "
            />


            {file && (

                <p className="
                    mt-3
                    text-sm
                    text-slate-300
                ">
                    Selected: {file.name}
                </p>

            )}


            <button
                type="button"
                onClick={handleUpload}
                disabled={!file || uploading}
                className="
                    mt-5
                    w-full
                    bg-violet-600
                    hover:bg-violet-700
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                    text-white
                    font-semibold
                    py-3
                    rounded-xl
                    transition
                "
            >
                {uploading
                    ? "Uploading..."
                    : "Upload Resume"
                }
            </button>

        </div>

    );
}