import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { ReviewItem } from '@/api/types';

import { SyncReview } from './SyncReview';

const mockItems: ReviewItem[] = [
  {
    id: '1',
    entity: 'Contact',
    recordName: 'John Doe',
    field: 'email',
    label: 'Email',
    type: 'update',
    currentValue: 'john@old.com',
    newValue: 'john@new.com',
    source: 'HubSpot',
    resolution: null,
    selected: true,
  },
  {
    id: '2',
    entity: 'Contact',
    recordName: 'John Doe',
    field: 'email',
    label: 'Email',
    type: 'update',
    currentValue: 'john@new.com',
    newValue: 'john@latest.com',
    source: 'HubSpot',
    resolution: null,
    selected: false,
  },
  {
    id: '3',
    entity: 'Deal',
    recordName: 'Big Sale',
    field: 'stage',
    label: 'Stage',
    type: 'conflict',
    currentValue: 'Discovery',
    newValue: 'Proposal',
    source: 'HubSpot',
    resolution: null,
  },
];

describe('SyncReview', () => {
  it('groups items by field and shows TimelineRow for repeated fields', () => {
    const onApply = vi.fn();
    const onCancel = vi.fn();
    render(<SyncReview items={mockItems} source="HubSpot" onApply={onApply} onCancel={onCancel} />);
    
    // Group header for John Doe (using regex for flexibility)
    expect(screen.getByText(/Contact(.*)John Doe/i)).toBeInTheDocument();
    
    // Timeline row header for Email
    expect(screen.getByText(/Email/i)).toBeInTheDocument();
    expect(screen.getByText(/2 VERSIONS/i)).toBeInTheDocument();
  });

  it('enforces mutually exclusive selection in timeline', () => {
    const onApply = vi.fn();
    const onCancel = vi.fn();
    render(<SyncReview items={mockItems} source="HubSpot" onApply={onApply} onCancel={onCancel} />);
    
    const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[];
    
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);
    
    // Click second version
    fireEvent.click(checkboxes[1]);
    
    expect(checkboxes[0].checked).toBe(false);
    expect(checkboxes[1].checked).toBe(true);
  });

  it('renders read-only mode correctly', () => {
    const onApply = vi.fn();
    const onCancel = vi.fn();
    const meta = { title: 'Past Sync', ts: 'Yesterday', version: 'v1', source: 'HubSpot' };
    render(
      <SyncReview 
        items={mockItems} 
        source="HubSpot" 
        readonly={true} 
        readonlyMeta={meta}
        onApply={onApply} 
        onCancel={onCancel} 
      />
    );
    
    expect(screen.getAllByText(/Read-Only/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Past Sync/i).length).toBeGreaterThan(0);
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  it('requires resolution for conflicts before applying', () => {
    const onApply = vi.fn();
    const onCancel = vi.fn();
    render(<SyncReview items={mockItems} source="HubSpot" onApply={onApply} onCancel={onCancel} />);
    
    // Top bar button
    const applyButtons = screen.getAllByRole('button', { name: /Apply/i });
    expect(applyButtons[0]).toBeDisabled();
    
    // Resolve conflict
    const keepButton = screen.getByText(/Your System/i);
    fireEvent.click(keepButton);
    
    expect(applyButtons[0]).not.toBeDisabled();
  });
});
