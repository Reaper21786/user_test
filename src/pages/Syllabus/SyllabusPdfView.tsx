import React from "react";

export function SyllabusPdfView({ material }) {
  // Example: material = your API object

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-xl bg-white p-6 shadow">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-indigo-50 p-3">
          <FileText className="h-8 w-8 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{material.title}</h1>
          <p className="text-gray-600">{material.description}</p>
        </div>
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-700">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          {material.durationInMinutes} min
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4" />
          Difficulty: {material.difficultLevel}
        </div>
        <div className="flex items-center gap-1">
          <BookOpen className="h-4 w-4" />
          Type: {material.contentType?.name}
        </div>
        <div className="flex items-center gap-1">
          <span>Size: {material.fileSizeMb} MB</span>
        </div>
        <div className="flex items-center gap-1">
          <span>Subscription: {material.subscriptionLevel}</span>
        </div>
      </div>

      {/* PDF Preview */}
      {material.fileMimeType === "application/pdf" && material.filePath && (
        <div className="h-[600px] w-full overflow-hidden rounded-lg border">
          <iframe src={material.filePath} title={material.title} width="100%" height="100%" className="border-0" />
        </div>
      )}

      {/* Download Button */}
      <div>
        <a
          href={material.filePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}
