import { useEffect } from 'react';

const SITE = 'Synat Rubber Products';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Rubber seals and elastomer parts since 1977`;
  }, [title]);
}
