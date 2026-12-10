import { useEffect, useState } from 'react';
import type { Property } from '../data/serraContent';
import { normalize } from '../utils/normalize';

export type ImovelPhotoApi = {
  code: string;
  urlPhoto: string;
  urlPhotoSmall: string;
  featuredPhoto: string;
};

export type ImovelDataApi = {
  code: number;
  category: string;
  neighborhood: string;
  city: string;
  dormitory: number;
  suite: number;
  vacancies: number;
};

export type ImovelApiItem = {
  data: ImovelDataApi;
  photos: ImovelPhotoApi[];
};

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'https://backend-casas-e-cases.onrender.com';

function formatTitleCase(value: string | undefined): string {
  if (!value) return '';
  return value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function formatCount(count: number, singular: string, plural: string): string | null {
  if (!count || count <= 0) return null;
  return `${count} ${count === 1 ? singular : plural}`;
}

export function getFeaturedPhotoUrl(photos: ImovelPhotoApi[]): string {
  if (!Array.isArray(photos) || photos.length === 0) return '';

  const featured =
    photos.find((photo) => photo.featuredPhoto?.trim().toLowerCase() === 'sim') ??
    photos[0];

  return featured?.urlPhoto || featured?.urlPhotoSmall || '';
}

export function mapImovelToProperty(item: ImovelApiItem): Property {
  const { data, photos } = item;
  const neighborhood = formatTitleCase(data.neighborhood);
  const city = formatTitleCase(data.city);

  const metaParts = [
    formatCount(data.dormitory, 'quarto', 'quartos'),
    formatCount(data.suite, 'suíte', 'suítes'),
    formatCount(data.vacancies, 'vaga', 'vagas'),
  ].filter((part): part is string => Boolean(part));

  return {
    id: data.code,
    image: getFeaturedPhotoUrl(photos ?? []),
    tag: data.category,
    title: neighborhood || data.category,
    text: [neighborhood, city].filter(Boolean).join(', '),
    meta: metaParts.join(' · '),
    value: `Cód. ${data.code}`,
  };
}

export async function fetchImoveis(signal?: AbortSignal, city?: string): Promise<Property[]> {
  const response = await fetch(`${API_BASE_URL}/v1/imoveis`, { signal });

  if (!response.ok) {
    throw new Error(`Erro ao carregar imóveis (${response.status})`);
  }

  const payload: ImovelApiItem | ImovelApiItem[] = await response.json();
  const items = Array.isArray(payload) ? payload : payload ? [payload] : [];

  const normalizedCity = city ? normalize(city).trim() : '';
  const filtered = normalizedCity
    ? items.filter((item) => normalize(item.data?.city).trim() === normalizedCity)
    : items;

  return filtered.map(mapImovelToProperty);
}

export function useImoveis(city?: string) {
  const [imoveis, setImoveis] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchImoveis(controller.signal, city)
      .then((data) => {
        setImoveis(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Erro ao carregar imóveis.');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [city]);

  return { imoveis, loading, error };
}

