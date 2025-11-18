import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ArrowRight, Lock, Smartphone } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sendOTP, verifyOTP } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import financeBackground from "@assets/stock_images/professional_finance_a69ae8fa.jpg";
import type { User } from "@shared/schema";

interface LoginFormProps {
  onLogin: (phoneNumber: string, password: string) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [loginType, setLoginType] = useState<"admin" | "client">("client");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(phoneNumber, password);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber) {
      toast({
        title: "Phone number required",
        description: "Please enter your mobile number",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await sendOTP(phoneNumber);
      setOtpSent(true);
      toast({
        title: "OTP Sent",
        description: "Check your WhatsApp for the verification code",
      });
    } catch (error) {
      toast({
        title: "Failed to send OTP",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await verifyOTP(phoneNumber, otp);
      toast({
        title: "Login successful",
        description: "Welcome back!",
      });
      window.location.reload();
    } catch (error) {
      toast({
        title: "Invalid OTP",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    setIsSubmitting(true);
    try {
      await sendOTP(phoneNumber);
      toast({
        title: "OTP Resent",
        description: "Check your WhatsApp for a new verification code",
      });
    } catch (error) {
      toast({
        title: "Failed to resend OTP",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToPhone = () => {
    setOtpSent(false);
    setOtp("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${financeBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-gray-900/97 to-slate-950/95" />
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-transparent to-amber-950/20" />
      
      <Card className="w-full max-w-[480px] relative z-10 shadow-2xl border-2 border-amber-900/20 backdrop-blur-xl bg-gradient-to-b from-slate-900/95 to-slate-950/95">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-amber-500/5 rounded-lg" />
        <CardHeader className="space-y-6 text-center pb-8 relative">
          <div className="flex justify-center">
            <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-emerald-600/30 via-emerald-700/20 to-amber-600/30 flex items-center justify-center ring-4 ring-emerald-500/20 shadow-xl shadow-emerald-900/50">
              <Shield className="h-12 w-12 text-emerald-400" />
            </div>
          </div>
          <div className="space-y-3">
            <CardTitle className="text-4xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">
              SecureDoc
            </CardTitle>
            <CardDescription className="text-base text-slate-300">
              Your financial documents, securely managed
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-8 pb-8 relative">
          <Tabs value={loginType} onValueChange={(v) => setLoginType(v as "admin" | "client")} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 h-12 bg-slate-800/50 border border-emerald-900/30">
              <TabsTrigger value="client" data-testid="tab-client" className="text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-teal-600 data-[state=active]:text-white gap-2">
                <Smartphone className="w-4 h-4" />
                Client
              </TabsTrigger>
              <TabsTrigger value="admin" data-testid="tab-admin" className="text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-teal-600 data-[state=active]:text-white gap-2">
                <Lock className="w-4 h-4" />
                Admin
              </TabsTrigger>
            </TabsList>
            
            {/* Client OTP Login */}
            <TabsContent value="client">
              {!otpSent ? (
                <form onSubmit={handleSendOTP} className="space-y-5">
                  <div className="space-y-2.5">
                    <Label htmlFor="client-phone" data-testid="label-client-phone" className="text-sm font-semibold">Mobile Number</Label>
                    <Input
                      id="client-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="font-mono h-11"
                      data-testid="input-client-phone"
                      required
                    />
                    <p className="text-xs text-muted-foreground">Enter your mobile number to receive an OTP via WhatsApp</p>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-11 text-base font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 gap-2"
                    disabled={isSubmitting}
                    data-testid="button-send-otp"
                  >
                    {isSubmitting ? "Sending..." : "Send OTP"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP} className="space-y-5">
                  <div className="space-y-2.5">
                    <Label htmlFor="otp" data-testid="label-otp" className="text-sm font-semibold">Enter OTP</Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="font-mono h-11 text-center text-2xl tracking-widest"
                      data-testid="input-otp"
                      maxLength={6}
                      required
                    />
                    <p className="text-xs text-muted-foreground">Check your WhatsApp for the 6-digit code sent to {phoneNumber}</p>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-11 text-base font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                    disabled={isSubmitting || otp.length !== 6}
                    data-testid="button-verify-otp"
                  >
                    {isSubmitting ? "Verifying..." : "Verify & Login"}
                  </Button>

                  <div className="flex flex-wrap gap-2 justify-between text-sm">
                    <button
                      type="button"
                      onClick={handleBackToPhone}
                      className="text-emerald-400 hover:text-emerald-300 transition-colors"
                      data-testid="button-back-to-phone"
                    >
                      Change number
                    </button>
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={isSubmitting}
                      className="text-emerald-400 hover:text-emerald-300 transition-colors disabled:opacity-50"
                      data-testid="button-resend-otp"
                    >
                      Resend OTP
                    </button>
                  </div>
                </form>
              )}
            </TabsContent>
            
            {/* Admin Password Login */}
            <TabsContent value="admin">
              <form onSubmit={handleAdminLogin} className="space-y-5">
                <div className="space-y-2.5">
                  <Label htmlFor="admin-phone" data-testid="label-admin-phone" className="text-sm font-semibold">Phone Number</Label>
                  <Input
                    id="admin-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="font-mono h-11"
                    data-testid="input-admin-phone"
                    required
                  />
                </div>
                <div className="space-y-2.5">
                  <Label htmlFor="admin-password" data-testid="label-admin-password" className="text-sm font-semibold">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    data-testid="input-admin-password"
                    className="h-11"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-11 text-base font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                  data-testid="button-admin-login"
                >
                  Sign In
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          {loginType === "client" && !otpSent && (
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                Don't have an account? Contact your administrator to register.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
