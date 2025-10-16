"use client"

import type { BuilderComponent } from "@/lib/funnel-builder"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Smartphone, Barcode, ShieldCheck, Lock } from "lucide-react"

interface CheckoutPreviewProps {
  components: BuilderComponent[]
  funnelData?: {
    productName: string
    productPrice: number
    installments: number
  }
}

export function CheckoutPreview({ components, funnelData }: CheckoutPreviewProps) {
  const checkoutForm = components.find((c) => c.type === "checkout-form")
  const orderBump = components.find((c) => c.type === "order-bump")

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Finalizar Pedido</h1>
          <p className="text-muted-foreground">Preencha seus dados para garantir sua vaga</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Informações Pessoais</h2>

              <div className="space-y-4">
                {checkoutForm?.props.fields?.includes("name") && (
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" placeholder="Seu nome completo" />
                  </div>
                )}

                {checkoutForm?.props.fields?.includes("email") && (
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" />
                  </div>
                )}

                {checkoutForm?.props.fields?.includes("phone") && (
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" placeholder="(00) 00000-0000" />
                  </div>
                )}

                {checkoutForm?.props.fields?.includes("cpf") && (
                  <div>
                    <Label htmlFor="cpf">CPF</Label>
                    <Input id="cpf" placeholder="000.000.000-00" />
                  </div>
                )}
              </div>

              {/* Payment Methods */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Forma de Pagamento</h3>

                <div className="space-y-3">
                  {checkoutForm?.props.paymentMethods?.includes("credit-card") && (
                    <Card className="p-4 cursor-pointer hover:border-primary transition-colors border-2">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">Cartão de Crédito</p>
                          <p className="text-sm text-muted-foreground">
                            Em até {funnelData?.installments || 12}x sem juros
                          </p>
                        </div>
                      </div>
                    </Card>
                  )}

                  {checkoutForm?.props.paymentMethods?.includes("pix") && (
                    <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">PIX</p>
                          <p className="text-sm text-muted-foreground">Aprovação imediata</p>
                        </div>
                      </div>
                    </Card>
                  )}

                  {checkoutForm?.props.paymentMethods?.includes("boleto") && (
                    <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                      <div className="flex items-center gap-3">
                        <Barcode className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">Boleto Bancário</p>
                          <p className="text-sm text-muted-foreground">Vencimento em 3 dias úteis</p>
                        </div>
                      </div>
                    </Card>
                  )}
                </div>
              </div>

              {/* Order Bump */}
              {orderBump && (
                <Card className="mt-6 p-4 bg-primary/5 border-primary/20">
                  <div className="flex items-start gap-3">
                    <Checkbox id="order-bump" defaultChecked={orderBump.props.checked} />
                    <div className="flex-1">
                      <Label htmlFor="order-bump" className="text-base font-semibold cursor-pointer">
                        🎁 Adicionar {orderBump.props.product}
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Por apenas R$ {orderBump.props.price} adicional
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Security Badge */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% seguro e criptografado</span>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-6">
              <h3 className="text-lg font-semibold mb-4">Resumo do Pedido</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{funnelData?.productName || "Produto"}</span>
                  <span className="font-medium">R$ {funnelData?.productPrice || 297}</span>
                </div>

                {orderBump?.props.checked && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{orderBump.props.product}</span>
                    <span className="font-medium">R$ {orderBump.props.price}</span>
                  </div>
                )}

                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">
                    R$ {(funnelData?.productPrice || 297) + (orderBump?.props.checked ? orderBump.props.price : 0)}
                  </span>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Finalizar Compra
              </Button>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantia de 7 dias</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
