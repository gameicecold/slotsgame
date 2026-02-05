export class LBGameSocketManager {
    
    private static gameSocketManager: LBGameSocketManager = null;
    public static get instance(): LBGameSocketManager {
        return LBGameSocketManager.gameSocketManager ? LBGameSocketManager.gameSocketManager : LBGameSocketManager.gameSocketManager = new LBGameSocketManager();
    }
    public static releaseSelf(): void {
        LBGameSocketManager.gameSocketManager = null;
    }

    
}


