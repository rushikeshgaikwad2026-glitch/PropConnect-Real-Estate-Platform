import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Star, Trash2, Upload } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { StateNotice } from '../ui/StateNotice';
import { ApiError } from '../../services/apiClient';
import {
  deletePropertyImage,
  setPrimaryPropertyImage,
  uploadPropertyImage,
} from '../../services/propertyService';
import type { PropertyImageRecord } from '../../types/property';

const ALLOWED_MIME_SET = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

interface PropertyImagesPanelProps {
  token: string;
  propertyId: string;
  propertyReference: string;
  images: PropertyImageRecord[];
  canManage: boolean;
  onImagesUpdated: (nextImages: PropertyImageRecord[]) => void;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file preview.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.readAsDataURL(file);
  });
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function PropertyImagesPanel({
  token,
  propertyId,
  propertyReference,
  images,
  canManage,
  onImagesUpdated,
}: PropertyImagesPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [setAsPrimary, setSetAsPrimary] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [busyImageId, setBusyImageId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PropertyImageRecord | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    setStatusMsg(null);
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      setPreviewDataUrl(null);
      return;
    }

    if (!ALLOWED_MIME_SET.has(file.type)) {
      setSelectedFile(null);
      setPreviewDataUrl(null);
      setErrorMsg('Unsupported file format. Only JPG, PNG, and WebP images are permitted.');
      return;
    }

    if (file.size <= 0 || file.size > MAX_SIZE_BYTES) {
      setSelectedFile(null);
      setPreviewDataUrl(null);
      setErrorMsg('File exceeds the 5 MB maximum upload size.');
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setSelectedFile(file);
      setPreviewDataUrl(dataUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to read image preview.');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setSubmitting(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const response = await uploadPropertyImage(token, propertyId, {
        fileName: selectedFile.name,
        mimeType: selectedFile.type as 'image/jpeg' | 'image/png' | 'image/webp',
        fileSizeBytes: selectedFile.size,
        previewDataUrl,
        setAsPrimary: setAsPrimary || images.length === 0,
      });
      onImagesUpdated(response.images);
      setSelectedFile(null);
      setPreviewDataUrl(null);
      setSetAsPrimary(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setStatusMsg(
        `Validated and added "${selectedFile.name}" to ${propertyReference} preview gallery.`,
      );
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : 'Failed to register image metadata. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSetPrimary = async (imageId: string) => {
    setBusyImageId(imageId);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const response = await setPrimaryPropertyImage(token, propertyId, imageId);
      onImagesUpdated(response.images);
      setStatusMsg('Primary property display image updated.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Failed to update primary image.');
    } finally {
      setBusyImageId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyImageId(deleteTarget.propertyImageId);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const response = await deletePropertyImage(
        token,
        propertyId,
        deleteTarget.propertyImageId,
      );
      onImagesUpdated(response.images);
      setStatusMsg(`Removed "${deleteTarget.fileName}" from gallery.`);
      setDeleteTarget(null);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Failed to remove image.');
    } finally {
      setBusyImageId(null);
    }
  };

  return (
    <div className="space-y-4">
      <StateNotice
        tone="warning"
        title="Cloud Object Storage Pending Configuration"
        description="Images are validated for format (JPG, PNG, WebP) and size (max 5 MB) with metadata and local preview thumbnails stored only in ephemeral Stage 2 preview memory. Large binary assets are not stored in PostgreSQL; permanent cloud object storage (GCS / S3) must be configured for production persistence."
      />

      {errorMsg ? (
        <StateNotice tone="error" title="Image validation / action failed" description={errorMsg} />
      ) : null}

      {statusMsg ? (
        <StateNotice tone="info" title="Gallery updated" description={statusMsg} />
      ) : null}

      {canManage ? (
        <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
          <h3 className="text-sm font-semibold text-[#17202A]">Add Property Image (SCR-015)</h3>
          <p className="mt-0.5 text-xs text-[#778394]">
            Accepted formats: JPG, PNG, WebP · Maximum file size: 5 MB
          </p>

          <div className="mt-3 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="property-image-file"
                  className="block text-xs font-medium text-[#465466]"
                >
                  Select Image File
                </label>
                <input
                  ref={fileInputRef}
                  id="property-image-file"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    void handleFileChange(e);
                  }}
                  className="mt-1 block w-full cursor-pointer rounded-md border border-[#D7DDE5] bg-[#FAFBFC] px-3 py-2 text-xs text-[#17202A] file:mr-3 file:rounded file:border-0 file:bg-[#142B4A] file:px-3 file:py-1 file:text-xs file:font-medium file:text-white hover:file:bg-[#1E3B63]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#465466]">
                <input
                  type="checkbox"
                  checked={setAsPrimary || images.length === 0}
                  disabled={images.length === 0}
                  onChange={(e) => setSetAsPrimary(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D7DDE5] text-[#245B91] focus:ring-[#245B91]"
                />
                <span>Set as primary property thumbnail</span>
              </label>
            </div>

            <Button
              variant="primary"
              size="md"
              disabled={!selectedFile || submitting}
              loading={submitting}
              onClick={() => {
                void handleUpload();
              }}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Upload Image Metadata</span>
            </Button>
          </div>

          {selectedFile && previewDataUrl ? (
            <div className="mt-4 flex flex-col gap-3 rounded-md border border-[#D7DDE5] bg-[#FAFBFC] p-3 sm:flex-row sm:items-center">
              <img
                src={previewDataUrl}
                alt={`Preview of ${selectedFile.name}`}
                className="h-20 w-28 rounded border border-[#D7DDE5] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#17202A]">{selectedFile.name}</p>
                <p className="text-xs text-[#778394] tabular-nums">
                  {selectedFile.type} · {formatFileSize(selectedFile.size)} · Ready to attach
                </p>
              </div>
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewDataUrl(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
              >
                Clear
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}

      {images.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#D7DDE5] bg-[#FAFBFC] px-6 py-10 text-center">
          <ImagePlus className="mx-auto h-8 w-8 text-[#778394]" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-[#17202A]">No images attached yet</p>
          <p className="mt-1 text-xs text-[#778394]">
            {canManage
              ? 'Upload JPG, PNG, or WebP property photos above to designate a primary display image.'
              : 'Authorized Sales Managers or Operations Coordinators can attach property images.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => {
            const busy = busyImageId === image.propertyImageId;
            return (
              <div
                key={image.propertyImageId}
                className={`flex flex-col overflow-hidden rounded-lg border bg-white ${
                  image.isPrimary ? 'border-[#245B91] ring-1 ring-[#245B91]/20' : 'border-[#D7DDE5]'
                }`}
              >
                <div className="relative h-44 bg-[#F3F5F8]">
                  {image.previewDataUrl ? (
                    <img
                      src={image.previewDataUrl}
                      alt={image.fileName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-[#778394]">
                      Metadata reference only (no binary preview)
                    </div>
                  )}
                  {image.isPrimary ? (
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded bg-[#142B4A] px-2 py-0.5 text-[11px] font-medium text-white">
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      Primary
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <p className="truncate text-sm font-medium text-[#17202A]" title={image.fileName}>
                      {image.fileName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#778394] tabular-nums">
                      {image.mimeType} · {formatFileSize(image.fileSizeBytes)} · Order #{image.displayOrder}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-[#778394]" title={image.storageReference}>
                      {image.storageReference}
                    </p>
                  </div>

                  {canManage ? (
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E5E9F0] pt-2.5">
                      {image.isPrimary ? (
                        <span className="text-xs font-medium text-[#245B91]">Primary image</span>
                      ) : (
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={busy}
                          onClick={() => {
                            void handleSetPrimary(image.propertyImageId);
                          }}
                        >
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Set Primary</span>
                        </Button>
                      )}

                      <Button
                        variant="tertiary"
                        size="sm"
                        disabled={busy}
                        onClick={() => setDeleteTarget(image)}
                        aria-label={`Delete ${image.fileName}`}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-[#C0393B]" aria-hidden="true" />
                        <span className="text-[#C0393B]">Remove</span>
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        title="Remove Property Image"
        subtitle="Confirm image removal from the property gallery"
        onClose={() => setDeleteTarget(null)}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              loading={Boolean(deleteTarget && busyImageId === deleteTarget.propertyImageId)}
              onClick={() => {
                void handleConfirmDelete();
              }}
            >
              Confirm Remove
            </Button>
          </>
        }
      >
        <p className="text-sm text-[#465466]">
          Are you sure you want to remove{' '}
          <span className="font-semibold text-[#17202A]">{deleteTarget?.fileName}</span> from{' '}
          <span className="font-mono text-[#17202A]">{propertyReference}</span>?
          {deleteTarget?.isPrimary && images.length > 1
            ? ' The next remaining image will automatically become the primary display image.'
            : ''}
        </p>
      </Modal>
    </div>
  );
}
