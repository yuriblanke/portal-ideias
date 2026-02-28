"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import {
  Plus,
  Heart,
  MessageCircle,
  Bell,
  LogOut,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Bot,
  Send,
  Eye,
  ThumbsUp,
  Share2,
  Bookmark,
  TrendingUp,
  Award,
  Target,
  Zap,
  BellRing,
  X,
} from "lucide-react";
import Image from "next/image";
import Select from "react-select";

import {
  mockIdeas,
  mockComments,
  aiResponses,
  suggestedQuestions,
  demoIdeas,
  Idea,
  Comment,
} from "@/lib/mockData";


type UserOption = {
  value: number;
  label: string;
};

const LOGGED_USER_NAME = "Yuri Blanke";

export default function InnovationPlatform() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newIdea, setNewIdea] = useState({
    title: "",
    description: "",
    problem: "",
    unidadeResponsavel: "",
  });
  const [useAI, setUseAI] = useState<boolean | null>(null);
  const [showAIResponse, setShowAIResponse] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    Array<{ type: "user" | "ai"; message: string }>
  >([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [coauthors, setCoauthors] = useState<UserOption[]>([]);
  const [loggedUser, setLoggedUser] = useState<any>(null);
  // Buscar ideias da API ao carregar
  useEffect(() => {
    fetch("http://localhost:3001/ideas")
      .then((res) => res.json())
      .then((data) => setIdeas(data))
      .catch(() => {
        toast({
          title: "Erro ao carregar ideias",
          description: "Não foi possível conectar à API de ideias.",
        });
      });
  }, []);
  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        const user = data.find((u: any) => u.name === LOGGED_USER_NAME);
        setLoggedUser(user);
      });
  }, []);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [showComments, setShowComments] = useState<number | null>(null);
  const [newComment, setNewComment] = useState("");
  const [notifications, setNotifications] = useState(3);
  const [isTyping, setIsTyping] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [currentDemoStep, setCurrentDemoStep] = useState(0);

  const { toast } = useToast();

  // Simulação de preenchimento automático
  const startDemo = () => {
    setDemoMode(true);
    setCurrentDemoStep(0);
    setIsModalOpen(true);

    // Simular digitação do título
    setTimeout(() => {
      const demoIdea = demoIdeas[0];
      let titleIndex = 0;
      const titleInterval = setInterval(() => {
        if (titleIndex <= demoIdea.title.length) {
          setNewIdea((prev) => ({
            ...prev,
            title: demoIdea.title.substring(0, titleIndex),
          }));
          titleIndex++;
        } else {
          clearInterval(titleInterval);
          // Simular digitação da descrição
          setTimeout(() => {
            let descIndex = 0;
            const descInterval = setInterval(() => {
              if (descIndex <= demoIdea.description.length) {
                setNewIdea((prev) => ({
                  ...prev,
                  description: demoIdea.description.substring(0, descIndex),
                }));
                descIndex++;
              } else {
                clearInterval(descInterval);
                // Simular digitação do problema
                setTimeout(() => {
                  let problemIndex = 0;
                  const problemInterval = setInterval(() => {
                    if (problemIndex <= demoIdea.problem.length) {
                      setNewIdea((prev) => ({
                        ...prev,
                        problem: demoIdea.problem.substring(0, problemIndex),
                      }));
                      problemIndex++;
                    } else {
                      clearInterval(problemInterval);
                      setUseAI(true);
                      toast({
                        title: "Demonstração Completa!",
                        description:
                          "Agora você pode enviar a ideia ou continuar explorando.",
                      });
                    }
                  }, 30);
                }, 1000);
              }
            }, 20);
          }, 1000);
        }
      }, 50);
    }, 1000);
  };

  const handleLike = (ideaId: number) => {
    setIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id === ideaId) {
          const newLiked = !idea.liked;
          toast({
            title: newLiked ? "Ideia curtida!" : "Curtida removida",
            description: newLiked
              ? "Você demonstrou interesse nesta ideia."
              : "Curtida removida com sucesso.",
          });
          return {
            ...idea,
            liked: newLiked,
            likes: newLiked ? idea.likes + 1 : idea.likes - 1,
          };
        }
        return idea;
      })
    );
  };

  const handleBookmark = (ideaId: number) => {
    setIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id === ideaId) {
          const newBookmarked = !idea.bookmarked;
          toast({
            title: newBookmarked ? "Ideia salva!" : "Ideia removida dos salvos",
            description: newBookmarked
              ? "Adicionada aos seus favoritos."
              : "Removida dos favoritos.",
          });
          return { ...idea, bookmarked: newBookmarked };
        }
        return idea;
      })
    );
  };

  const handleFollow = (ideaId: number) => {
    setIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id === ideaId) {
          const newFollowing = !idea.following;
          toast({
            title: newFollowing ? "Acompanhando ideia!" : "Parou de acompanhar",
            description: newFollowing
              ? "Você receberá notificações sobre atualizações."
              : "Notificações desativadas.",
          });
          return { ...idea, following: newFollowing };
        }
        return idea;
      })
    );
  };

  const handleSubmitIdea = async () => {
    if (
      newIdea.title &&
      newIdea.description &&
      newIdea.unidadeResponsavel &&
      loggedUser
    ) {
      const idea = {
        title: newIdea.title,
        description: newIdea.description,
        author: loggedUser.name,
        authorRole: "Servidor X - Sua Unidade",
        unidadeResponsavel: newIdea.unidadeResponsavel,
        coauthors: coauthors.map(
          (option: any) => users.find((u: any) => u.id === option.value)?.name
        ),
        date: new Date().toISOString().split("T")[0],
        status: "Nova",
        tags: ["Nova Ideia", "Inovação"],
        likes: 0,
        comments: [],
        alignment: "medium",
        category: "Geral",
        impact: "Médio",
        difficulty: "Médio",
        liked: false,
        bookmarked: false,
        following: true,
      };
      try {
        const res = await fetch("http://localhost:3001/ideas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(idea),
        });
        const saved = await res.json();
        setIdeas((prev) => [saved, ...prev]);
        setShowAIResponse(true);
        setNewIdea({
          title: "",
          description: "",
          problem: "",
          unidadeResponsavel: "",
        });
        setIsModalOpen(false);
        setDemoMode(false);
        toast({
          title: "Ideia enviada com sucesso!",
          description:
            "Sua ideia está sendo analisada pela IA e será avaliada pela equipe.",
        });
      } catch {
        toast({
          title: "Erro ao enviar ideia",
          description: "Não foi possível salvar a ideia na API.",
        });
      }
    }
  };

  const handleSendMessage = () => {
    if (currentMessage.trim()) {
      setChatMessages((prev) => [
        ...prev,
        { type: "user", message: currentMessage },
      ]);
      setIsTyping(true);

      // Simular delay da IA
      setTimeout(() => {
        const response =
          aiResponses[currentMessage as keyof typeof aiResponses] ||
          `Entendi sua pergunta sobre "${currentMessage}". Com base nas melhores práticas, sugiro: 1) Consultar o manual de procedimentos, 2) Alinhar com sua chefia imediata, 3) Considerar aspectos de segurança e conformidade. Posso ajudar com mais detalhes específicos?`;

        setChatMessages((prev) => [...prev, { type: "ai", message: response }]);
        setIsTyping(false);
        setCurrentMessage("");
      }, 1500);
    }
  };

  const handleAddComment = (ideaId: number) => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now(),
        author: "Você",
        content: newComment,
        date: new Date().toISOString().split("T")[0],
        likes: 0,
      };

      setIdeas((prev) =>
        prev.map((idea) => {
          if (idea.id === ideaId) {
            return { ...idea, comments: [...idea.comments, comment] };
          }
          return idea;
        })
      );

      setNewComment("");
      toast({
        title: "Comentário adicionado!",
        description: "Seu comentário foi publicado com sucesso.",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Nova":
        return "bg-blue-100 text-blue-800";
      case "Em avaliação":
        return "bg-yellow-100 text-yellow-800";
      case "Em colaboração":
        return "bg-green-100 text-green-800";
      case "Implementada":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getAlignmentIcon = (alignment: string) => {
    switch (alignment) {
      case "high":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "medium":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case "low":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Alto":
        return "text-green-600";
      case "Médio":
        return "text-yellow-600";
      case "Baixo":
        return "text-gray-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster />

      {/* Header Fixo */}
      <header className="bg-white shadow-sm border-b-2 border-blue-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Image
                src="/images/l3-logo.png"
                alt="Logo L3"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-blue-900">
                  L3 Innovation Lab
                </h1>
                <p className="text-sm text-gray-600">Laboratório de Inovação</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={startDemo}
                className="text-blue-900 border-blue-900 hover:bg-blue-50"
              >
                <Zap className="w-4 h-4 mr-2" />
                Demo Interativo
              </Button>
              <div className="relative">
                <Button variant="ghost" size="sm" className="relative">
                  <BellRing className="w-5 h-5 text-blue-900" />
                  {notifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications}
                    </span>
                  )}
                </Button>
              </div>
              <Button
                variant="outline"
                className="text-blue-900 border-blue-900 hover:bg-blue-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Conteúdo Principal */}
          <div className="lg:col-span-3">
            {/* Seção de Boas-vindas */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg p-8 text-white mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    Compartilhe sua ideia.
                  </h2>
                  <p className="text-xl text-blue-100">
                    A inovação começa com você.
                  </p>
                  <div className="flex items-center space-x-6 mt-4 text-blue-200">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5" />
                      <span className="text-sm">
                        {ideas.length} ideias ativas
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span className="text-sm">156 colaboradores</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="w-5 h-5" />
                      <span className="text-sm">12 implementadas</span>
                    </div>
                  </div>
                </div>
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <Button
                      size="lg"
                      className="bg-white text-blue-900 hover:bg-gray-100"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Nova Ideia
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-blue-900 flex items-center">
                        <Target className="w-5 h-5 mr-2" />
                        Compartilhe sua ideia inovadora
                        {demoMode && (
                          <Badge className="ml-2 bg-green-100 text-green-800">
                            Modo Demo Ativo
                          </Badge>
                        )}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Título da sua ideia *
                        </label>
                        <Input
                          placeholder="Ex: Sistema de análise preditiva para investigações"
                          value={newIdea.title}
                          onChange={(e) =>
                            setNewIdea({ ...newIdea, title: e.target.value })
                          }
                          className={
                            demoMode ? "border-green-300 bg-green-50" : ""
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Descreva sua ideia *
                        </label>
                        <Textarea
                          placeholder="Descreva detalhadamente sua ideia..."
                          rows={4}
                          value={newIdea.description}
                          onChange={(e) =>
                            setNewIdea({
                              ...newIdea,
                              description: e.target.value,
                            })
                          }
                          className={
                            demoMode ? "border-green-300 bg-green-50" : ""
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Qual problema essa ideia resolve? (opcional)
                        </label>
                        <Textarea
                          placeholder="Descreva o problema que sua ideia pretende resolver..."
                          rows={3}
                          value={newIdea.problem}
                          onChange={(e) =>
                            setNewIdea({ ...newIdea, problem: e.target.value })
                          }
                          className={
                            demoMode ? "border-green-300 bg-green-50" : ""
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Unidade responsável *
                        </label>
                        <Input
                          placeholder="Ex: Equipe de IA, DevOps, RH..."
                          value={newIdea.unidadeResponsavel}
                          onChange={(e) =>
                            setNewIdea({
                              ...newIdea,
                              unidadeResponsavel: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Convide outros usuários para colaborar com você nessa ideia
                        </label>
                        <Select
                          value={coauthors.length > 0 ? coauthors[0].value : undefined}
                          onValueChange={(value) => {
                            const user = users.find((u: any) => u.id === Number(value));
                            if (!user) return;
                            const alreadySelected = coauthors.find((c) => c.value === user.id);
                            if (alreadySelected) {
                              setCoauthors(coauthors.filter((c) => c.value !== user.id));
                            } else {
                              setCoauthors([
                                { value: user.id, label: `${user.name} (${user.departamento})` },
                                ...coauthors,
                              ]);
                            }
                          }}
                        >
                          <SelectContent>
                            {/* Selecionados no topo */}
                            {coauthors.map((option) => (
                              <SelectItem key={option.value} value={String(option.value)}>
                                <input
                                  type="checkbox"
                                  checked={true}
                                  readOnly
                                  className="mr-2"
                                />
                                {option.label}
                              </SelectItem>
                            ))}
                            {/* Restantes abaixo */}
                            {users
                              .filter((u: any) =>
                                loggedUser &&
                                u.id !== loggedUser.id &&
                                !coauthors.some((c) => c.value === u.id)
                              )
                              .map((u: any) => (
                                <SelectItem key={u.id} value={String(u.id)}>
                                  <input
                                    type="checkbox"
                                    checked={false}
                                    readOnly
                                    className="mr-2"
                                  />
                                  {u.name} ({u.departamento})
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-blue-900 mb-3">
                          <Bot className="w-4 h-4 inline mr-2" />
                          Quer ajuda da IA para estruturar sua ideia?
                        </p>
                        <div className="flex space-x-3">
                          <Button
                            variant={useAI === true ? "default" : "outline"}
                            size="sm"
                            onClick={() => setUseAI(true)}
                            className={useAI === true ? "bg-blue-900" : ""}
                          >
                            Sim
                          </Button>
                          <Button
                            variant={useAI === false ? "default" : "outline"}
                            size="sm"
                            onClick={() => setUseAI(false)}
                            className={useAI === false ? "bg-blue-900" : ""}
                          >
                            Não
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-end space-x-3">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsModalOpen(false);
                            setDemoMode(false);
                            setNewIdea({
                              title: "",
                              description: "",
                              problem: "",
                              unidadeResponsavel: "",
                            });
                          }}
                        >
                          Cancelar
                        </Button>
                        <Button
                          onClick={handleSubmitIdea}
                          disabled={!newIdea.title || !newIdea.description}
                          className="bg-blue-900 hover:bg-blue-800"
                        >
                          Enviar Ideia
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Resposta da IA após envio */}
            {showAIResponse && (
              <Card className="mb-8 border-blue-200 animate-in slide-in-from-top-4">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-blue-900 flex items-center">
                    <Bot className="w-5 h-5 mr-2" />
                    Análise da IA - Copiloto de Inovação
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto"
                      onClick={() => setShowAIResponse(false)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Ideias similares encontradas:
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div>
                            <span className="text-sm font-medium">
                              Sistema de Reconhecimento Facial para Aeroportos
                            </span>
                            <p className="text-xs text-gray-600">
                              Similaridade: 78% • Status: Em colaboração
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedIdea(ideas[0])}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Ver detalhes
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div>
                            <span className="text-sm font-medium">
                              IA para Análise de Lavagem de Dinheiro
                            </span>
                            <p className="text-xs text-gray-600">
                              Similaridade: 65% • Status: Implementada
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedIdea(ideas[3])}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Ver detalhes
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Alinhamento com a estratégia:
                      </h4>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-green-700 font-medium">
                          Alto alinhamento
                        </span>
                        <span className="text-sm text-gray-600">
                          - Está alinhada com o Plano Estratégico 2024-2027
                        </span>
                      </div>
                      <div className="mt-2 text-sm text-gray-600">
                        <strong>Eixos estratégicos relacionados:</strong>{" "}
                        Modernização Tecnológica, Eficiência Operacional
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        <strong>Sugestão da IA:</strong> Sua ideia tem
                        potencial! Recomendo colaborar com a equipe do "Sistema
                        de Reconhecimento Facial" para sinergia tecnológica.
                      </p>
                      <div className="flex space-x-3 mt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            toast({
                              title: "Solicitação enviada!",
                              description:
                                "Agente Silva foi notificado sobre seu interesse em colaborar.",
                            })
                          }
                        >
                          Colaborar com existente
                        </Button>
                        <Button
                          size="sm"
                          className="bg-blue-900"
                          onClick={() => setShowAIResponse(false)}
                        >
                          Seguir com minha ideia
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Lista de Ideias */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Ideias da Comunidade
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{ideas.length} ideias compartilhadas</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>
                      +{Math.floor(Math.random() * 5) + 1} esta semana
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {ideas.map((idea) => (
                  <Card
                    key={idea.id}
                    className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <CardTitle className="text-lg text-gray-900 hover:text-blue-900 cursor-pointer">
                              {idea.title}
                            </CardTitle>
                            {getAlignmentIcon(idea.alignment)}
                            <Badge className={getStatusColor(idea.status)}>
                              {idea.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">
                            {idea.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {idea.tags.map((tag, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs hover:bg-blue-100 cursor-pointer"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                              <Target className="w-3 h-3" />
                              <span>
                                Impacto:{" "}
                                <span className={getImpactColor(idea.impact)}>
                                  {idea.impact}
                                </span>
                              </span>
                            </span>
                            <span>Dificuldade: {idea.difficulty}</span>
                            <span>Categoria: {idea.category}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Avatar className="w-7 h-7">
                              <AvatarFallback className="text-xs bg-blue-100 text-blue-900">
                                {idea.author
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{idea.author}</div>
                              <div className="text-xs text-gray-500">
                                {idea.authorRole}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>
                              {new Date(idea.date).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`transition-colors ${
                              idea.liked
                                ? "text-red-600 hover:text-red-700"
                                : "text-gray-600 hover:text-red-600"
                            }`}
                            onClick={() => handleLike(idea.id)}
                          >
                            <Heart
                              className={`w-4 h-4 mr-1 ${
                                idea.liked ? "fill-current" : ""
                              }`}
                            />
                            {idea.likes}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-600 hover:text-blue-600"
                            onClick={() =>
                              setShowComments(
                                showComments === idea.id ? null : idea.id
                              )
                            }
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {idea.comments.length}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`transition-colors ${
                              idea.bookmarked
                                ? "text-yellow-600 hover:text-yellow-700"
                                : "text-gray-600 hover:text-yellow-600"
                            }`}
                            onClick={() => handleBookmark(idea.id)}
                          >
                            <Bookmark
                              className={`w-4 h-4 ${
                                idea.bookmarked ? "fill-current" : ""
                              }`}
                            />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`transition-colors ${
                              idea.following
                                ? "text-green-600 hover:text-green-700"
                                : "text-gray-600 hover:text-green-600"
                            }`}
                            onClick={() => handleFollow(idea.id)}
                          >
                            <Bell
                              className={`w-4 h-4 ${
                                idea.following ? "fill-current" : ""
                              }`}
                            />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-600 hover:text-blue-600"
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Seção de Comentários */}
                      {showComments === idea.id && (
                        <div className="mt-4 pt-4 border-t space-y-3">
                          <h5 className="font-medium text-gray-900">
                            Comentários ({idea.comments.length})
                          </h5>
                          {idea.comments.map((comment) => (
                            <div
                              key={comment.id}
                              className="bg-gray-50 p-3 rounded-lg"
                            >
                              <div className="flex items-center space-x-2 mb-2">
                                <Avatar className="w-6 h-6">
                                  <AvatarFallback className="text-xs bg-blue-100 text-blue-900">
                                    {comment.author
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-sm">
                                  {comment.author}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {new Date(comment.date).toLocaleDateString(
                                    "pt-BR"
                                  )}
                                </span>
                              </div>
                              <p className="text-sm text-gray-700">
                                {comment.content}
                              </p>
                              <div className="flex items-center space-x-2 mt-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-xs text-gray-500 hover:text-red-600"
                                >
                                  <ThumbsUp className="w-3 h-3 mr-1" />
                                  {comment.likes}
                                </Button>
                              </div>
                            </div>
                          ))}
                          <div className="flex space-x-2">
                            <Input
                              placeholder="Adicione um comentário..."
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              onKeyPress={(e) =>
                                e.key === "Enter" && handleAddComment(idea.id)
                              }
                              className="text-sm"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleAddComment(idea.id)}
                              disabled={!newComment.trim()}
                              className="bg-blue-900"
                            >
                              <Send className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Copiloto de IA Lateral */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-blue-900 flex items-center">
                  <Bot className="w-5 h-5 mr-2" />
                  Copiloto de Inovação
                  <div className="ml-auto w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div className="text-sm text-gray-600 mb-4">
                    Perguntas sugeridas:
                  </div>
                  <div className="space-y-2">
                    {suggestedQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="w-full text-left justify-start text-xs h-auto py-2 px-3 hover:bg-blue-50 hover:border-blue-300"
                        onClick={() => setCurrentMessage(question)}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>

                  {/* Chat com IA */}
                  <div className="border-t pt-4">
                    <div className="h-48 overflow-y-auto space-y-3 mb-3">
                      {chatMessages.length === 0 && (
                        <div className="text-center text-gray-500 text-xs py-8">
                          <Bot className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                          Olá! Sou seu assistente de inovação. Como posso
                          ajudar?
                        </div>
                      )}
                      {chatMessages.map((msg, index) => (
                        <div
                          key={index}
                          className={`text-xs p-2 rounded-lg animate-in slide-in-from-bottom-2 ${
                            msg.type === "user"
                              ? "bg-blue-100 text-blue-900 ml-4"
                              : "bg-gray-100 text-gray-800 mr-4"
                          }`}
                        >
                          {msg.message}
                        </div>
                      ))}
                      {isTyping && (
                        <div className="bg-gray-100 text-gray-800 mr-4 text-xs p-2 rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"></div>
                            <div
                              className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Faça uma pergunta..."
                        value={currentMessage}
                        onChange={(e) => setCurrentMessage(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        className="text-xs"
                      />
                      <Button
                        size="sm"
                        onClick={handleSendMessage}
                        disabled={!currentMessage.trim()}
                        className="bg-blue-900"
                      >
                        <Send className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Rodapé */}
      <footer className="bg-blue-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">Contato Innovation Lab</h4>
              <p className="text-blue-200 text-sm">innovation@l3.tech</p>
              <p className="text-blue-200 text-sm">Tel: (11) 3000-8000</p>
              <p className="text-blue-200 text-sm">São Paulo - SP</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Sistema</h4>
              <p className="text-blue-200 text-sm">Versão 2.1.0</p>
              <p className="text-blue-200 text-sm">
                Última atualização: Janeiro 2024
              </p>
              <p className="text-blue-200 text-sm">
                Status: <span className="text-green-300">Online</span>
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Informações</h4>
              <p className="text-blue-200 text-sm">
                Plataforma interna L3 Innovation Lab
              </p>
              <p className="text-blue-200 text-sm">
                Acesso restrito a colaboradores
              </p>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center">
            <p className="text-blue-200 text-sm">
              © 2024 L3 - Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
