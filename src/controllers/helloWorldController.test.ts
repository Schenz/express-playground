import { helloWorld } from './helloWorldController';

test('helloWorld sends correct response', () => {
	const req = {} as any;
	const res = { send: jest.fn() } as any;

	helloWorld(req, res);

	expect(res.send).toHaveBeenCalledWith('Hello, World!');
});