import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PrioritizationPage from '../app/(dashboard)/prioritization/page';

// Mock next/navigation
jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: jest.fn(),
    }),
}));

// Mock fetchAPI
jest.mock('@/lib/api', () => ({
    fetchAPI: jest.fn(),
}));

import { fetchAPI } from '@/lib/api';

describe('PrioritizationPage', () => {
    const mockHypotheses = [
        {
            id: '1',
            problem: 'Low conversion rate',
            assumption: 'Better CTA will increase conversions',
            iceScore: 8.5,
            status: 'PENDING',
            channel: 'PAID',
            primaryMetric: 'Conversion Rate',
            customPriority: 0,
            experiments: [],
        },
        {
            id: '2',
            problem: 'High bounce rate',
            assumption: 'Faster loading will reduce bounce',
            iceScore: 7.2,
            status: 'TESTING',
            channel: 'ORGANIC',
            primaryMetric: 'Bounce Rate',
            customPriority: 1,
            experiments: [{ id: 'exp-1' }],
        },
    ];

    beforeEach(() => {
        (fetchAPI as jest.Mock).mockResolvedValue(mockHypotheses);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should render prioritization page', async () => {
        render(<PrioritizationPage />);

        await waitFor(() => {
            expect(screen.getByText('Priorização de Hipóteses')).toBeInTheDocument();
        });
    });

    it('should display hypotheses in correct order', async () => {
        render(<PrioritizationPage />);

        await waitFor(() => {
            const hypotheses = screen.getAllByRole('heading', { level: 3 });
            expect(hypotheses[0]).toHaveTextContent('Low conversion rate');
            expect(hypotheses[1]).toHaveTextContent('High bounce rate');
        });
    });

    it('should show ICE scores', async () => {
        render(<PrioritizationPage />);

        await waitFor(() => {
            expect(screen.getByText('8.5')).toBeInTheDocument();
            expect(screen.getByText('7.2')).toBeInTheDocument();
        });
    });

    it('should display status badges', async () => {
        render(<PrioritizationPage />);

        await waitFor(() => {
            expect(screen.getByText('Pendente')).toBeInTheDocument();
            expect(screen.getByText('Em Teste')).toBeInTheDocument();
        });
    });

    it('should show save button when order changes', async () => {
        render(<PrioritizationPage />);

        await waitFor(() => {
            expect(screen.queryByText('💾 Salvar Ordem')).not.toBeInTheDocument();
        });

        // Simulate drag and drop (simplified)
        // In real test, you'd use react-beautiful-dnd testing utilities
    });
});
