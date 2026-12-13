import { getBrowserStorage } from '@src/lib/storage/core/browserStorage';
import { readStoredText, removeStoredText, writeStoredText } from './storedText';

vi.mock('@src/lib/storage/core/browserStorage', () => ({ getBrowserStorage: vi.fn() }));
const storageMock = vi.mocked(getBrowserStorage);

describe('stored text', () => {
  beforeEach(() => {
    localStorage.clear();
    storageMock.mockReturnValue(localStorage);
  });

  it('writes, reads and removes a text', () => {
    writeStoredText('k', 'v');

    expect(readStoredText('k')).toBe('v');

    removeStoredText('k');

    expect(readStoredText('k')).toBeNull();
  });

  it('keeps nothing and fails nowhere without storage', () => {
    storageMock.mockReturnValue(null);

    writeStoredText('k', 'v');
    removeStoredText('k');

    expect(readStoredText('k')).toBeNull();
  });

  it('fails nowhere when the storage itself throws (e.g. the quota is full)', () => {
    const throwing = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {
        throw new Error('denied');
      },
    } as unknown as Storage;
    storageMock.mockReturnValue(throwing);

    expect(() => writeStoredText('k', 'v')).not.toThrow();
    expect(() => removeStoredText('k')).not.toThrow();
    expect(readStoredText('k')).toBeNull();
  });
});
