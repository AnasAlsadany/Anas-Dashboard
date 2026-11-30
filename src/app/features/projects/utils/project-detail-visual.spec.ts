import { projectImageVisual } from './project-detail-visual';

describe('projectImageVisual', () => {
  it('shows a library icon as the bundled picture, not a PrimeIcon class', () => {
    expect(projectImageVisual({ imageName: '', imageUrl: 'icon:fi-br-globe' })).toEqual({
      icon: '',
      image: 'iconLibrary/fi-br-globe.svg',
    });
  });

  it('keeps PrimeIcon classes and plain URLs working', () => {
    expect(projectImageVisual({ imageName: '', imageUrl: 'icon:pi-star' })).toEqual({
      icon: 'pi-star',
      image: '',
    });
    expect(projectImageVisual({ imageName: '', imageUrl: 'https://cdn.test/x.png' })).toEqual({
      icon: '',
      image: 'https://cdn.test/x.png',
    });
  });
});
