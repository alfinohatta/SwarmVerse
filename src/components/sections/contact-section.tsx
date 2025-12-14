import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-secondary">
      <div className="section-container">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="section-title !text-3xl">Engage With Us</CardTitle>
              <CardDescription className="section-subtitle !text-base !mt-2">
                Our teams are ready to assist. Whether you are an institution exploring asset tokenization or a journalist covering the future of finance, please direct your inquiry below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="e.g. Satoshi Nakamoto" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email</Label>
                    <Input id="email" type="email" placeholder="e.g. satoshi@gmx.com" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="inquiry-type">Inquiry Topic</Label>
                     <Select>
                        <SelectTrigger id="inquiry-type">
                            <SelectValue placeholder="Select the most relevant topic..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="institutional-services">Institutional Onboarding</SelectItem>
                            <SelectItem value="asset-issuance">Asset Issuance & Tokenization</SelectItem>
                            <SelectItem value="platform-partnerships">Ecosystem & Protocol Partnerships</SelectItem>
                            <SelectItem value="press-media">Press & Media Inquiries</SelectItem>
                            <SelectItem value="general-question">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="Please provide specific details regarding your inquiry..." rows={5} />
                </div>
                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Submit Securely</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
