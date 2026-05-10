const fs = require('fs');
const path = require('path');

const readRoute = (fileName) =>
  fs.readFileSync(path.join(__dirname, '..', fileName), 'utf8');

describe('Express route order', () => {
  it('keeps fixed exercise routes before the dynamic :id route', () => {
    const source = readRoute('exercises.js');
    const categoriesIndex = source.indexOf("router.get('/categories'");
    const randomIndex = source.indexOf("router.get('/random'");
    const idIndex = source.indexOf("router.get('/:id'");

    expect(categoriesIndex).toBeGreaterThan(-1);
    expect(randomIndex).toBeGreaterThan(-1);
    expect(idIndex).toBeGreaterThan(-1);
    expect(categoriesIndex).toBeLessThan(idIndex);
    expect(randomIndex).toBeLessThan(idIndex);
  });

  it('keeps fixed goal routes before the dynamic :id route', () => {
    const source = readRoute('goals.js');
    const statsIndex = source.indexOf("router.get('/stats/overview'");
    const upcomingIndex = source.indexOf("router.get('/upcoming'");
    const idIndex = source.indexOf("router.get('/:id'");

    expect(statsIndex).toBeGreaterThan(-1);
    expect(upcomingIndex).toBeGreaterThan(-1);
    expect(idIndex).toBeGreaterThan(-1);
    expect(statsIndex).toBeLessThan(idIndex);
    expect(upcomingIndex).toBeLessThan(idIndex);
  });
});
