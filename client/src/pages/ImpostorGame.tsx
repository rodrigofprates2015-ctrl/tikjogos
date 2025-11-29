import { useState, useEffect } from "react";
import { useGameStore, type GameModeType } from "@/lib/gameStore";
import { Link } from "wouter";
import { 
  User, 
  Zap, 
  Copy, 
  LogOut, 
  Play, 
  Crown,
  Loader2,
  Eye,
  EyeOff,
  ArrowLeft,
  Rocket,
  MapPin,
  Swords,
  Target,
  HelpCircle,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const getModeEmoji = (modeId: string) => {
  switch (modeId) {
    case 'palavraSecreta': return '🔤';
    case 'palavras': return '📍';
    case 'duasFaccoes': return '⚔️';
    case 'categoriaItem': return '🎯';
    case 'perguntasDiferentes': return '🤔';
    default: return '🎮';
  }
};

const NeonLines = () => (
  <>
    <div className="absolute top-[15%] left-0 w-[40%] neon-line-cyan transform -skew-y-6"></div>
    <div className="absolute top-[15%] right-0 w-[40%] neon-line-pink transform skew-y-6"></div>
    <div className="absolute bottom-[15%] left-0 w-[40%] neon-line-pink transform skew-y-6"></div>
    <div className="absolute bottom-[15%] right-0 w-[40%] neon-line-cyan transform -skew-y-6"></div>
  </>
);

const HomeScreen = () => {
  const { setUser, createRoom, joinRoom, isLoading } = useGameStore();
  const [name, setNameInput] = useState("");
  const [code, setCodeInput] = useState("");
  const { toast } = useToast();

  const handleCreate = () => {
    if (!name.trim()) {
      toast({ title: "Nome necessário", description: "Por favor, digite seu nome.", variant: "destructive" });
      return;
    }
    setUser(name);
    createRoom();
  };

  const handleJoin = async () => {
    if (!name.trim()) {
      toast({ title: "Nome necessário", description: "Por favor, digite seu nome.", variant: "destructive" });
      return;
    }
    if (!code.trim()) {
      toast({ title: "Código inválido", description: "Digite o código da sala.", variant: "destructive" });
      return;
    }
    
    setUser(name);
    const success = await joinRoom(code.toUpperCase());
    if (!success) {
      toast({ title: "Erro ao entrar", description: "Sala não encontrada ou código inválido.", variant: "destructive" });
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md space-y-8 animate-fade-in p-4 relative z-10">
      <div className="text-center mb-6">
        <div className="relative inline-block mb-6">
          <div className="w-20 h-20 rounded-full border-2 border-[#00f2ea] flex items-center justify-center relative overflow-hidden"
               style={{ boxShadow: '0 0 20px #00f2ea, 0 0 40px rgba(0, 242, 234, 0.3)' }}>
            <User className="w-10 h-10 text-[#00f2ea]" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff0050] rounded-full animate-pulse"
               style={{ boxShadow: '0 0 10px #ff0050' }}></div>
        </div>
        
        <h1 className="text-5xl font-black tracking-wider relative" data-text="IMPOSTOR">
          <span className="relative">
            <span className="absolute -left-[2px] text-[#00f2ea] opacity-70">IMPOSTOR</span>
            <span className="absolute left-[2px] text-[#ff0050] opacity-70">IMPOSTOR</span>
            <span className="relative text-white">IMPOSTOR</span>
          </span>
        </h1>
        <p className="text-gray-400 text-sm mt-3 tracking-widest uppercase">Edição Espacial</p>
      </div>

      <div className="w-full space-y-4">
        <div className="relative">
          <Input
            type="text"
            placeholder="Seu apelido de tripulante"
            value={name}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full p-6 h-14 rounded-lg bg-black border-2 border-gray-800 text-white text-center text-lg placeholder:text-gray-600 focus-visible:ring-0 focus-visible:border-[#00f2ea] transition-all"
            style={{ boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.5)' }}
            data-testid="input-name"
          />
        </div>

        <Button 
          onClick={handleCreate} 
          disabled={isLoading}
          className="w-full h-14 bg-transparent border-2 border-[#ff0050] text-[#ff0050] hover:bg-[#ff0050]/10 font-bold text-lg rounded-lg transition-all"
          style={{ boxShadow: '0 0 15px rgba(255, 0, 80, 0.3)' }}
          data-testid="button-create-room"
        >
          {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Zap className="mr-2" />}
          CRIAR SALA
        </Button>

        <div className="flex items-center gap-4 py-3">
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
          <span className="text-gray-600 text-xs font-bold tracking-widest">OU</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="CÓDIGO"
              value={code}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              maxLength={4}
              className="w-full h-14 p-6 rounded-lg bg-black border-2 border-gray-800 text-white text-center uppercase tracking-[0.3em] font-mono font-bold text-lg focus-visible:ring-0 focus-visible:border-[#00f2ea] transition-all"
              data-testid="input-room-code"
            />
          </div>
          <Button 
            onClick={handleJoin}
            disabled={isLoading}
            className="h-14 px-8 bg-transparent border-2 border-[#00f2ea] text-[#00f2ea] hover:bg-[#00f2ea]/10 font-bold rounded-lg transition-all"
            style={{ boxShadow: '0 0 15px rgba(0, 242, 234, 0.3)' }}
            data-testid="button-join-room"
          >
            ENTRAR
          </Button>
        </div>

        <div className="mt-8 text-center">
          <Link href="/privacidade" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </div>
  );
};

const LobbyScreen = () => {
  const { room, user, goToModeSelect, leaveGame } = useGameStore();
  const { toast } = useToast();

  if (!room) return null;

  const isHost = room.hostId === user?.uid;
  const players = room.players || [];

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.origin + "/#" + room.code);
    toast({ title: "Copiado!", description: "Link da sala copiado para a área de transferência." });
  };

  return (
    <div className="flex flex-col w-full max-w-md h-full py-6 px-4 animate-fade-in relative z-10">
      <div className="w-full flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
        <div onClick={copyLink} className="cursor-pointer group">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest mb-1 group-hover:text-[#00f2ea] transition-colors">Código da Sala</p>
          <h2 className="text-4xl font-black tracking-widest font-mono flex items-center gap-3">
            <span className="text-[#00f2ea]" style={{ textShadow: '0 0 10px #00f2ea' }} data-testid="text-room-code">{room.code}</span>
            <Copy className="w-4 h-4 text-gray-600 group-hover:text-[#00f2ea] transition-colors" />
          </h2>
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={leaveGame}
          className="w-10 h-10 rounded-lg border border-gray-800 hover:border-[#ff0050] hover:bg-[#ff0050]/10 text-gray-500 hover:text-[#ff0050] transition-all"
          data-testid="button-leave-room"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 w-full bg-black/50 rounded-xl p-4 mb-4 overflow-y-auto border border-gray-800 scrollbar-hide">
        <h3 className="text-gray-500 text-xs font-bold uppercase mb-4 flex items-center gap-2 tracking-widest">
          Tripulantes ({players.length})
          <span className="flex-1 h-[1px] bg-gray-800"></span>
        </h3>
        <ul className="space-y-3 pb-4">
          {players.map((p) => {
            const isMe = p.uid === user?.uid;
            const isPlayerHost = p.uid === room.hostId;
            const initial = p.name.charAt(0).toUpperCase();
            
            return (
              <li 
                key={p.uid} 
                className={cn(
                  "p-3 rounded-lg flex items-center justify-between border transition-all duration-300",
                  isMe ? "border-[#00f2ea] bg-[#00f2ea]/5" : "border-gray-800 bg-black/30 hover:border-gray-700"
                )}
                data-testid={`player-${p.uid}`}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold border-2",
                    isMe ? "border-[#00f2ea] text-[#00f2ea]" : "border-gray-700 text-gray-400"
                  )}>
                    {initial}
                  </div>
                  <div className="flex flex-col">
                    <span className={cn("font-medium", isMe ? "text-[#00f2ea]" : "text-white")}>
                      {p.name} {isMe && '(Você)'}
                    </span>
                    {isPlayerHost && (
                      <span className="text-[10px] text-[#ff0050] uppercase tracking-widest font-bold flex items-center gap-1">
                        <Crown className="w-3 h-3" /> Capitão
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {isHost ? (
        <div className="w-full animate-fade-in">
          <Button 
            onClick={goToModeSelect}
            disabled={players.length < 3}
            className="w-full h-16 btn-neon-filled font-bold text-lg rounded-lg transition-all active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed"
            data-testid="button-start-game"
          >
            <Play className="mr-2 fill-current" /> ESCOLHER MODO
          </Button>
          {players.length < 3 && (
            <p className="text-center text-xs text-[#ff0050] mt-3">Mínimo de 3 tripulantes</p>
          )}
        </div>
      ) : (
        <div className="w-full text-center text-gray-500 py-4 flex flex-col items-center gap-3">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#00f2ea] rounded-full animate-bounce" style={{ animationDelay: '0ms', boxShadow: '0 0 10px #00f2ea' }}></div>
            <div className="w-2 h-2 bg-[#00f2ea] rounded-full animate-bounce" style={{ animationDelay: '150ms', boxShadow: '0 0 10px #00f2ea' }}></div>
            <div className="w-2 h-2 bg-[#00f2ea] rounded-full animate-bounce" style={{ animationDelay: '300ms', boxShadow: '0 0 10px #00f2ea' }}></div>
          </div>
          <p className="text-sm">Aguardando o capitão iniciar...</p>
        </div>
      )}
    </div>
  );
};

const ModeSelectScreen = () => {
  const { room, gameModes, selectedMode, selectMode, startGame, backToLobby, fetchGameModes } = useGameStore();

  useEffect(() => {
    fetchGameModes();
  }, [fetchGameModes]);

  if (!room) return null;

  return (
    <div className="flex flex-col w-full max-w-md h-full py-6 px-4 animate-fade-in relative z-10">
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={backToLobby}
          className="w-10 h-10 rounded-lg border border-gray-800 hover:border-[#00f2ea] text-gray-400 hover:text-[#00f2ea] transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-white">Escolha o Modo</h2>
          <p className="text-gray-500 text-sm">Selecione como jogar</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pb-4 scrollbar-hide">
        {gameModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => selectMode(mode.id as GameModeType)}
            className={cn(
              "w-full p-4 rounded-xl border-2 text-left transition-all duration-300",
              selectedMode === mode.id 
                ? "border-[#00f2ea] bg-[#00f2ea]/5" 
                : "border-gray-800 bg-black/50 hover:border-gray-700"
            )}
            style={selectedMode === mode.id ? { boxShadow: '0 0 20px rgba(0, 242, 234, 0.2)' } : {}}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center text-2xl border-2",
                selectedMode === mode.id ? "border-[#00f2ea] bg-[#00f2ea]/10" : "border-gray-800 bg-black"
              )}>
                {getModeEmoji(mode.id)}
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg">{mode.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{mode.desc}</p>
              </div>
              {selectedMode === mode.id && (
                <div className="w-6 h-6 rounded-full bg-[#00f2ea] flex items-center justify-center"
                     style={{ boxShadow: '0 0 10px #00f2ea' }}>
                  <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      <Button 
        onClick={startGame}
        disabled={!selectedMode}
        className="w-full h-16 btn-neon-filled font-bold text-lg rounded-lg transition-all active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Rocket className="mr-2" /> INICIAR PARTIDA
      </Button>
    </div>
  );
};

const GameScreen = () => {
  const { user, room, returnToLobby } = useGameStore();
  const [isRevealed, setIsRevealed] = useState(false);

  if (!room) return null;

  const isHost = room.hostId === user?.uid;
  const isImpostor = user?.uid === room.impostorId;
  const gameData = room.gameData;
  const gameMode = room.gameMode;

  const renderInnocentContent = () => {
    if (!gameData) return null;

    switch (gameMode) {
      case 'palavraSecreta':
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Palavra Secreta</p>
              <h2 className="text-4xl text-white font-black tracking-wide">{gameData.word}</h2>
            </div>
            <p className="text-gray-400 text-sm">Dê dicas sutis sobre a palavra!</p>
          </div>
        );
      
      case 'palavras':
        const myRole = user?.uid ? gameData.roles?.[user.uid] : null;
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Local</p>
              <h2 className="text-3xl text-white font-black">{gameData.location}</h2>
            </div>
            <div className="w-full h-[1px] bg-[#00f2ea]/30"></div>
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Sua Função</p>
              <h3 className="text-2xl text-white font-bold">{myRole}</h3>
            </div>
            <p className="text-gray-400 text-sm">Descreva o local de acordo com sua função!</p>
          </div>
        );
      
      case 'duasFaccoes':
        const myFaction = user?.uid ? gameData.factionMap?.[user.uid] : null;
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Sua Palavra</p>
              <h2 className="text-4xl text-white font-black">{myFaction}</h2>
            </div>
            <p className="text-gray-400 text-sm">
              Existem duas palavras no jogo!<br/>
              Descubra quem é do seu time.
            </p>
          </div>
        );
      
      case 'categoriaItem':
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Categoria</p>
              <h3 className="text-2xl text-white font-bold">{gameData.category}</h3>
            </div>
            <div className="w-full h-[1px] bg-[#00f2ea]/30"></div>
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Item</p>
              <h2 className="text-4xl text-white font-black">{gameData.item}</h2>
            </div>
            <p className="text-gray-400 text-sm">Descreva o item de forma indireta!</p>
          </div>
        );
      
      case 'perguntasDiferentes':
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#00f2ea] text-sm uppercase tracking-widest font-bold">Sua Pergunta</p>
              <h2 className="text-2xl text-white font-bold leading-relaxed">"{gameData.question}"</h2>
            </div>
            <p className="text-gray-400 text-sm">Responda naturalmente!</p>
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderImpostorContent = () => {
    if (!gameData) return null;

    switch (gameMode) {
      case 'palavraSecreta':
        return (
          <div className="space-y-4 text-center">
            <p className="text-gray-300 text-lg font-medium">
              Finja que você sabe a palavra!<br/>
              Engane a todos.
            </p>
          </div>
        );
      
      case 'palavras':
        return (
          <div className="space-y-4 text-center">
            <p className="text-gray-300 text-lg font-medium">
              Você não sabe o local!<br/>
              Tente descobrir através das dicas.
            </p>
          </div>
        );
      
      case 'duasFaccoes':
        return (
          <div className="space-y-4 text-center">
            <p className="text-gray-300 text-lg font-medium">
              Existem duas palavras no jogo!<br/>
              Você não sabe nenhuma delas.
            </p>
          </div>
        );
      
      case 'categoriaItem':
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#ff0050] text-sm uppercase tracking-widest font-bold">Categoria</p>
              <h3 className="text-2xl text-white font-bold">{gameData.category}</h3>
            </div>
            <p className="text-gray-300 text-lg font-medium">
              Você só sabe a categoria!<br/>
              Descubra o item específico.
            </p>
          </div>
        );
      
      case 'perguntasDiferentes':
        return (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-[#ff0050] text-sm uppercase tracking-widest font-bold">Sua Pergunta (Diferente!)</p>
              <h2 className="text-2xl text-white font-bold leading-relaxed">"{gameData.impostorQuestion}"</h2>
            </div>
            <p className="text-gray-300 text-sm">
              Sua pergunta é diferente dos outros!<br/>
              Aja naturalmente.
            </p>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md h-full p-6 animate-fade-in space-y-6 relative z-10">
      
      <div 
        className={cn(
          "w-full aspect-[3/4] max-h-[500px] rounded-2xl p-8 flex flex-col items-center justify-center text-center relative transition-all duration-500 cursor-pointer overflow-hidden",
          isRevealed 
            ? (isImpostor ? "impostor-card" : "innocent-card")
            : "bg-black border-2 border-gray-800"
        )}
        onClick={() => setIsRevealed(!isRevealed)}
        data-testid="card-reveal"
      >
        {!isRevealed ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Eye className="w-20 h-20 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-400">TOQUE PARA REVELAR</h3>
            <p className="text-gray-600 text-sm">Veja sua função secreta</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 animate-fade-in w-full">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsRevealed(false); }}
              className="absolute top-4 right-4 w-10 h-10 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <EyeOff className="w-5 h-5 text-white/60" />
            </button>
             
            {isImpostor ? (
              <>
                <div className="w-24 h-24 rounded-xl border-2 border-[#ff0050] flex items-center justify-center mb-2"
                     style={{ boxShadow: '0 0 30px rgba(255, 0, 80, 0.3)' }}>
                  <User className="w-12 h-12 text-[#ff0050]" />
                </div>
                <h2 className="text-4xl font-black tracking-widest uppercase" 
                    style={{ color: '#ff0050', textShadow: '0 0 20px #ff0050' }}
                    data-testid="text-role-impostor">IMPOSTOR</h2>
                {renderImpostorContent()}
              </>
            ) : (
              <>
                <div className="w-24 h-24 rounded-xl border-2 border-[#00f2ea] flex items-center justify-center mb-2"
                     style={{ boxShadow: '0 0 30px rgba(0, 242, 234, 0.3)' }}>
                  <Rocket className="w-12 h-12 text-[#00f2ea]" />
                </div>
                <h2 className="text-3xl font-black tracking-widest uppercase"
                    style={{ color: '#00f2ea', textShadow: '0 0 20px #00f2ea' }}
                    data-testid="text-role-crew">TRIPULANTE</h2>
                {renderInnocentContent()}
              </>
            )}
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm text-center">
        {isRevealed ? "Toque para esconder" : "Toque para ver sua função"}
      </p>

      {isHost && (
        <Button 
          onClick={returnToLobby}
          className="mt-4 border-2 border-gray-700 bg-transparent text-gray-400 hover:border-[#00f2ea] hover:text-[#00f2ea] hover:bg-transparent w-full rounded-lg"
          data-testid="button-return-lobby"
        >
          <ArrowLeft className="mr-2 w-4 h-4" /> Nova Rodada
        </Button>
      )}
    </div>
  );
};


export default function ImpostorGame() {
  const { status } = useGameStore();

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center font-poppins text-white overflow-hidden relative grid-bg">
      <NeonLines />

      {status === 'home' && <HomeScreen />}
      {status === 'lobby' && <LobbyScreen />}
      {status === 'modeSelect' && <ModeSelectScreen />}
      {status === 'playing' && <GameScreen />}
    </div>
  );
}
