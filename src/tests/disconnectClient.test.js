jest.mock("whatsapp-web.js", () => ({ Client: jest.fn(), LocalAuth: jest.fn() }));
jest.mock("../repositories/client/clientRepository", () => ({
  getClient: jest.fn(),
  setClient: jest.fn(),
  getAllPersisted: jest.fn(),
}));
jest.mock("../utils/functions/functions", () => ({
  notifyConnection: jest.fn(),
  cleanSessionDir: jest.fn(),
  resetClient: jest.fn(),
  isDatabaseAvailable: jest.fn(),
}));

const clientService = require("../services/client/clientService");
const clientRepo = require("../repositories/client/clientRepository");
const functions = require("../utils/functions/functions");
const utils = require("../utils/constants");

describe("disconnectClient", () => {
  const id = "123e4567";

  beforeEach(() => {
    jest.clearAllMocks();
    clientService._activeClients.clear();
    jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  it("desconecta um cliente ativo e limpa a sessão", async () => {
    const destroy = jest.fn().mockResolvedValue();
    clientRepo.getClient.mockResolvedValue({ id, status: utils.STATE_CONNECTED });
    clientService._activeClients.set(id, { client: { destroy }, status: utils.STATE_CONNECTED });

    await expect(clientService.disconnectClient(id)).resolves.toBe(true);

    expect(clientRepo.setClient).toHaveBeenCalledWith(id, { status: utils.STATE_DISCONNECTED });
    expect(destroy).toHaveBeenCalled();
    expect(clientService._activeClients.has(id)).toBe(false);
    expect(functions.cleanSessionDir).toHaveBeenCalledWith(id);
  });

  it("falha com NOT_ACTIVE se o cliente não existir na base de dados", async () => {
    clientRepo.getClient.mockResolvedValue(null);

    await expect(clientService.disconnectClient(id)).rejects.toThrow("NOT_ACTIVE");
    expect(clientRepo.setClient).not.toHaveBeenCalled();
  });

  it("falha com NOT_ACTIVE se o cliente não estiver em memória", async () => {
    clientRepo.getClient.mockResolvedValue({ id });

    await expect(clientService.disconnectClient(id)).rejects.toThrow("NOT_ACTIVE");
    expect(functions.cleanSessionDir).toHaveBeenCalledWith(id);
  });

  it("continua e remove o cliente mesmo se destroy() falhar", async () => {
    const destroy = jest.fn().mockRejectedValue(new Error("destroy fail"));
    clientRepo.getClient.mockResolvedValue({ id });
    clientService._activeClients.set(id, { client: { destroy } });

    await expect(clientService.disconnectClient(id)).resolves.toBe(true);
    expect(clientService._activeClients.has(id)).toBe(false);
  });
});
