import { fromProblem } from './from-problem';
import { HttpError } from './http-error';
import { readBody } from './read-body';

/** Non-2xx Response → HttpError, whether or not its body follows the contract. */
export async function errorFromResponse(response: Response): Promise<HttpError> {
  return new HttpError(response.status, fromProblem(response.status, await readBody(response)));
}
