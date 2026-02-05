import { AudioPlay } from "../../../../Script/External/AudioPlay";
export class GameDataManager{
    private static instant: GameDataManager;
    public static get instance(): GameDataManager {
        return GameDataManager.instant ? GameDataManager.instant : GameDataManager.instant = new GameDataManager();
    }
    public static releaseSelf(): void {
        GameDataManager.instant = null;
    }

    public static GAME_PLAYER = 1

    // public static yazhu = ["360", "270", "180", "90", "45", "18", "9", "4.5", "1.8", "0.9"];
    // public static BetNumList = [360, 270, 180, 90, 45, 18, 9, 4.5, 1.8, 0.9];

    public BetNumList:Array<number> = [];
    // 是否能开始
    public bCanStart:boolean = true
    // 免费次数
    public nFreeCount:number = 0;
    // 中的免费次数
    public nFreepinWin:number = 0; 
    // 是否自动玩
    public isAutoPlay:boolean = false;
    // 下注的索引
    public nBetIndex:number = 0;
    // 当前金币
    public nCurrMyGold:number = 0;
    // 奖池金币
    public nJackpotGold:number = 0;

    // 结算数据
    public tTotalResult:any = {};
    public tResult:any = null;

    // 临时存储数据
    public tempData:any = null;

    public bWaitUpdateJackPort:boolean = false;


    // 
    public nWinPoolOutGold:number = 0;
    public nWinBoxGold:number = 0; // 赢取的宝箱金币
    public nWinLineGold:number = 0;
    public nMyGold:number = 0;
    public bIsPrizeLine:boolean = false;    // 是否中线
    public bIsPrizeBox:boolean = false;     // 是否中箱子
    public bIsPrizeLucky:boolean = false;   // 是否中幸运草
    public bIsPrizeJackport:boolean = false;   // 是否中奖池

    public FruitIds:Array<number> = []; //抽奖结果显示的水果
    
    clearData(){
        
    }

    // 播放音效
    public static playEffect(name:string)
    {
        // 播放背景音乐
        let bundleName = 'FruitSlot';
        AudioPlay.getInstance().playEffect("sound/"+ name, false, bundleName);
    }
    
    // 播放背景音乐
    public static playBgMusic(name:string)
    {
        // 播放背景音乐
        let bundleName = 'FruitSlot';
        AudioPlay.getInstance().playMusic("sound/"+ name, bundleName);
    }
   
}
