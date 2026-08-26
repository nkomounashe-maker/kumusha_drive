declare module "paynow" {
  export class Paynow {
    constructor(integrationId: string, integrationKey: string, resultUrl: string, returnUrl: string);
    createPayment(reference: string, authEmail: string): {
      add(title: string, amount: number, quantity?: number): unknown;
    };
    send(payment: unknown): Promise<
      | {
          success: boolean;
          hasRedirect?: boolean;
          redirectUrl?: string;
          pollUrl?: string;
          error?: string;
          status?: string;
        }
      | undefined
    >;
    sendMobile(
      payment: unknown,
      phone: string,
      method: string,
    ): Promise<
      | {
          success: boolean;
          pollUrl?: string;
          instructions?: string;
          error?: string;
          status?: string;
        }
      | undefined
    >;
    pollTransaction(url: string): Promise<{ status?: string; success?: boolean; error?: string } | undefined>;
    parseStatusUpdate(response: string): { status: string; reference?: string };
  }
}
