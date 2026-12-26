import { featureProps, Feature } from '@lib/translation/services/dto/feature';

describe('Feature DTO', () => {
  it('should define Feature interface properties', () => {
    const feature: Feature = {
      key: 'test-feature',
    };
    expect(feature.key).toBe('test-feature');
  });

  describe('featureProps', () => {
    it('should be defined', () => {
      expect(featureProps).toBeTruthy();
    });

    it('should contain key property', () => {
      const keyProp = featureProps.get('key');
      expect(keyProp).toBeTruthy();
    });
  });
});
