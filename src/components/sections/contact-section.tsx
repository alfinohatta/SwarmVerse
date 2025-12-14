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
              <CardTitle className="section-title !text-3xl">Get in Touch</CardTitle>
              <CardDescription className="section-subtitle !text-base !mt-2">
                We're here to help you navigate the world of on-chain finance. Whether you're an investor, asset issuer, or a potential partner, our team is ready to assist.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email Address</Label>
                    <Input id="email" type="email" placeholder="name@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="inquiry-type">Topic of Inquiry</Label>
                     <Select>
                        <SelectTrigger id="inquiry-type">
                            <SelectValue placeholder="Please select a topic..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="institutional-investing">Institutional Investing</SelectItem>
                            <SelectItem value="asset-issuance">Asset Issuance & Tokenization</SelectItem>
                            <SelectItem value="strategic-partnerships">Strategic Partnerships</SelectItem>
                            <SelectItem value="media-relations">Media & Press Relations</SelectItem>
                            <SelectItem value="general-support">General Support</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="Please describe your inquiry in detail..." rows={5} />
                </div>
                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Submit Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
