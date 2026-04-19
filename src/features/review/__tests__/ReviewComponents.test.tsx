import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { UpdateRow } from '../UpdateRow';
import { ConflictRow } from '../ConflictRow';

describe('Review Row Components', () => {
  describe('UpdateRow', () => {
    const mockItem = {
      id: '1',
      type: 'update' as const,
      entity: 'Contact',
      recordName: 'John Doe',
      field: 'email',
      label: 'Email Address',
      currentValue: 'old@example.com',
      newValue: 'new@example.com',
      source: 'HubSpot',
      selected: true,
    };

    it('renders field label and values correctly', () => {
      render(<UpdateRow item={mockItem} onToggle={vi.fn()} />);
      
      const label = screen.getByText('Email Address');
      expect(label).toBeInTheDocument();
      // Test weight 600 for label
      expect(label).toHaveClass('font-semibold'); 

      const oldVal = screen.getByText('old@example.com');
      expect(oldVal).toBeInTheDocument();
      // Test diff background Ruby
      expect(oldVal.className).toMatch(/bg-\[#fef2f2\]/);
      // Values should have font-light (weight 300)
      expect(oldVal).toHaveClass('font-light');

      const newVal = screen.getByText('new@example.com');
      expect(newVal).toBeInTheDocument();
      // Test diff background Success Green
      expect(newVal.className).toMatch(/bg-\[#f0fdf4\]/);
      expect(newVal).toHaveClass('font-light');
    });

    it('drops opacity to 0.5 when unselected', () => {
      const { container } = render(<UpdateRow item={{ ...mockItem, selected: false }} onToggle={vi.fn()} />);
      expect(container.firstChild).toHaveClass('opacity-50');
    });

    it('calls onToggle when checkbox is clicked', () => {
      const onToggle = vi.fn();
      render(<UpdateRow item={mockItem} onToggle={onToggle} />);
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      expect(onToggle).toHaveBeenCalledWith('1', false);
    });
  });

  describe('ConflictRow', () => {
    const mockConflict = {
      id: '2',
      type: 'conflict' as const,
      entity: 'Contact',
      recordName: 'Jane Doe',
      field: 'phone',
      label: 'Phone Number',
      currentValue: '123-456',
      newValue: '987-654',
      source: 'HubSpot',
      resolution: null,
    };

    it('renders side-by-side choice with correct labels', () => {
      render(<ConflictRow item={mockConflict} onResolve={vi.fn()} source="HubSpot" />);
      
      expect(screen.getByText('Phone Number')).toBeInTheDocument();
      expect(screen.getByText('Your current value')).toBeInTheDocument();
      expect(screen.getByText('123-456')).toBeInTheDocument();
      expect(screen.getByText('From HubSpot')).toBeInTheDocument();
      expect(screen.getByText('987-654')).toBeInTheDocument();
    });

    it('calls onResolve with "keep" when current value is clicked', () => {
      const onResolve = vi.fn();
      render(<ConflictRow item={mockConflict} onResolve={onResolve} source="HubSpot" />);
      
      const keepOption = screen.getByText('Your current value').closest('div')!;
      fireEvent.click(keepOption);
      expect(onResolve).toHaveBeenCalledWith('2', 'keep');
    });

    it('calls onResolve with "accept" when incoming value is clicked', () => {
      const onResolve = vi.fn();
      render(<ConflictRow item={mockConflict} onResolve={onResolve} source="HubSpot" />);
      
      const acceptOption = screen.getByText('From HubSpot').closest('div')!;
      fireEvent.click(acceptOption);
      expect(onResolve).toHaveBeenCalledWith('2', 'accept');
    });
  });
});
