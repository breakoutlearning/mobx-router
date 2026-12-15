// The package is ESM, but jest 25 only runs CommonJS. ts-jest compiles the
// sources, the tests and the ESM-only dependencies to CommonJS.
const esmOnlyDependencies = ['query-string', 'filter-obj', 'split-on-first'];

module.exports = {
    transform: {
        '^.+\\.[tj]sx?$': 'ts-jest'
    },
    transformIgnorePatterns: [
        `node_modules/(?!(\\.pnpm/)?(${esmOnlyDependencies.join('|')})[@/])`
    ],
    globals: {
        'ts-jest': { tsConfig: 'tsconfig.test.json', isolatedModules: true }
    },
    // Source imports end in .js for Node; jest resolves the .ts file.
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1'
    },
    testRegex: '((\\.|/)spec)\\.tsx?$',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    moduleDirectories: ['node_modules', 'src'],
};
