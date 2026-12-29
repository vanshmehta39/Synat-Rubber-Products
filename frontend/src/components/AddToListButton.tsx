import { Check, Plus } from 'lucide-react';
import { enquiryList, useEnquiryList } from '../lib/enquiryList';

interface Props {
  id: string;
  name: string;
  quantity?: string;
  className?: string;
}

/** Adds a product to the enquiry list, or takes it off again. */
export function AddToListButton({ id, name, quantity, className = '' }: Props) {
  const added = useEnquiryList().some((item) => item.id === id);
  return (
    <button
      type="button"
      aria-pressed={added}
      aria-label={added ? `Remove ${name} from your enquiry list` : `Add ${name} to your enquiry list`}
      onClick={() => (added ? enquiryList.remove(id) : enquiryList.add(id, quantity))}
      className={`btn ${added ? 'btn-added' : 'btn-outline'} ${className}`}
    >
      {added ? <Check key="in" className="w-4 h-4 pop-in" aria-hidden="true" /> : <Plus className="w-4 h-4" aria-hidden="true" />}
      {added ? 'In your list' : 'Add to list'}
    </button>
  );
}
