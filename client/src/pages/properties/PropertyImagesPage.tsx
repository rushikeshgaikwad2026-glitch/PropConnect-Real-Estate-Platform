import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PropertyImagesPanel } from '../../components/properties/PropertyImagesPanel';
import { Button } from '../../components/ui/Button';
import { StateNotice } from '../../components/ui/StateNotice';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import { getPropertyDetails } from '../../services/propertyService';
import type { PropertyDetailResponse, PropertyImageRecord } from '../../types/property';

export function PropertyImagesPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token, hasPermission } = useAuth();

  const [detail, setDetail] = useState<PropertyDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canManage = hasPermission('property.image.manage');

  useEffect(() => {
    if (!token || !id) return;
    let cancelled = false;
    getPropertyDetails(token, id)
      .then((res) => {
        if (!cancelled) {
          setDetail(res);
          setErrorMsg(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(
            err instanceof ApiError ? err.message : 'Unable to load property images.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, id]);

  const handleImagesUpdated = (nextImages: PropertyImageRecord[]) => {
    setDetail((prev) => (prev ? { ...prev, images: nextImages } : prev));
  };

  return (
    <div className="space-y-4">

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
            Property Image Management
          </h1>
          <p className="mt-0.5 text-xs text-[#465466]">
            SCR-015 ·{' '}
            {detail
              ? `${detail.property.propertyReference} — ${detail.property.propertyTitle}`
              : 'Loading property details...'}
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={() => navigate(id ? `/properties/${id}` : '/properties')}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Property Details</span>
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3 rounded-lg border border-[#D7DDE5] bg-white p-6">
          <div className="h-6 w-48 animate-pulse rounded bg-[#F3F5F8]" />
          <div className="h-40 w-full animate-pulse rounded bg-[#F3F5F8]" />
        </div>
      ) : errorMsg || !detail || !token ? (
        <StateNotice
          tone="error"
          title="Could not load property images"
          description={errorMsg ?? 'Property record is unavailable.'}
          actionLabel="Back to Properties"
          onAction={() => navigate('/properties')}
        />
      ) : (
        <PropertyImagesPanel
          token={token}
          propertyId={detail.property.propertyId}
          propertyReference={detail.property.propertyReference}
          images={detail.images}
          canManage={canManage}
          onImagesUpdated={handleImagesUpdated}
        />
      )}
    </div>
  );
}
