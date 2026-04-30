import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileTextIcon, UploadIcon } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (file: File, type: 'text') => void;
}

export function FileUpload({ onFileUpload }: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        onFileUpload(file, 'text');
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/*': ['.pdf'],
    },
  });

  return (
    <div className="mt-8">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'}`}
      >
        <input {...getInputProps()} />
        <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-2 text-lg">Drag & drop a file here, or click to select</p>
        <p className="text-sm text-gray-500 mt-1">
          Supported formats: .pdf
        </p>
        <div className="flex justify-center mt-6 space-x-8">
          <div className="flex flex-col items-center">
            <FileTextIcon className="h-10 w-10 text-indigo-500" />
            <span className="mt-2 text-sm">PDF Files</span>
          </div>
        </div>
      </div>
    </div>
  );
}
