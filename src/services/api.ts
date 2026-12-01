import { Rug, FilterState } from '../types/rug';
import { MOCK_RUGS } from '../data/rugs';

// Configure your ASP.NET Core API endpoint here (e.g., https://localhost:7001/api)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export class RugApiService {
  /**
   * Fetch all rugs with optional filtering and sorting.
   * If .NET backend is available, it queries https://localhost:7001/api/rugs.
   * Otherwise, it seamlessly falls back to high-fidelity mock data.
   */
  static async getRugs(filter?: Partial<FilterState>): Promise<Rug[]> {
    if (API_BASE_URL) {
      try {
        const queryParams = new URLSearchParams();
        if (filter?.searchQuery) queryParams.append('search', filter.searchQuery);
        if (filter?.category && filter.category !== 'All') queryParams.append('category', filter.category);
        if (filter?.sortBy) queryParams.append('sortBy', filter.sortBy);

        const res = await fetch(`${API_BASE_URL}/rugs?${queryParams.toString()}`, {
          next: { revalidate: 60 } // Next.js cache revalidation
        });
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        console.warn('.NET API unreachable, using local curated catalog data:', err);
      }
    }

    // Client/Mock Filtering
    let results = [...MOCK_RUGS];

    if (filter) {
      if (filter.searchQuery) {
        const q = filter.searchQuery.toLowerCase();
        results = results.filter(
          r => r.name.toLowerCase().includes(q) ||
               r.collection.toLowerCase().includes(q) ||
               r.material.toLowerCase().includes(q) ||
               r.colors.some(c => c.toLowerCase().includes(q))
        );
      }

      if (filter.category && filter.category !== 'All') {
        results = results.filter(r => r.category === filter.category);
      }

      if (filter.style && filter.style.length > 0) {
        results = results.filter(r => filter.style!.includes(r.style));
      }

      if (filter.weaveType && filter.weaveType.length > 0) {
        results = results.filter(r => filter.weaveType!.includes(r.weaveType));
      }

      if (filter.color && filter.color.length > 0) {
        results = results.filter(r =>
          filter.color!.some(fc =>
            r.colors.some(rc => rc.toLowerCase().includes(fc.toLowerCase()))
          )
        );
      }

      if (filter.size && filter.size.length > 0) {
        results = results.filter(r =>
          filter.size!.some(fs =>
            r.sizes.some(rs => rs.sizeLabel.toLowerCase().includes(fs.toLowerCase()))
          )
        );
      }

      if (filter.readyToShipOnly) {
        results = results.filter(r => r.isReadyToShip);
      }

      if (filter.minPrice !== undefined && filter.maxPrice !== undefined) {
        results = results.filter(r => {
          const minRugPrice = Math.min(...r.sizes.map(s => s.price));
          return minRugPrice >= (filter.minPrice || 0) && minRugPrice <= (filter.maxPrice || Infinity);
        });
      }

      if (filter.sortBy) {
        switch (filter.sortBy) {
          case 'price-asc':
            results.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
            break;
          case 'price-desc':
            results.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
            break;
          case 'rating':
            results.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            results.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
            break;
          default:
            results.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        }
      }
    }

    return results;
  }

  /**
   * Fetch single rug details by ID
   */
  static async getRugById(id: string): Promise<Rug | null> {
    if (API_BASE_URL) {
      try {
        const res = await fetch(`${API_BASE_URL}/rugs/${id}`);
        if (res.ok) return await res.json();
      } catch (err) {
        console.warn('.NET API unreachable, using mock data:', err);
      }
    }

    const found = MOCK_RUGS.find(r => r.id === id);
    return found || null;
  }
}

