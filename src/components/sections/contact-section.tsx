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
              <CardTitle className="section-title !text-3xl">Connect With Our Team</CardTitle>
              <CardDescription className="section-subtitle !text-base !mt-2">
                Whether you're exploring institutional services, asset issuance, or have a press inquiry, we're ready to provide the information you need.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Full Name</Label>
                    <Input id="name" placeholder="e.g. Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Official Email Address</Label>
                    <Input id="email" type="email" placeholder="e.g. jane@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="inquiry-type">Nature of Inquiry</Label>
                     <Select>
                        <SelectTrigger id="inquiry-type">
                            <SelectValue placeholder="Select a relevant topic..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="institutional-services">Institutional & Fund Services</SelectItem>
                            <SelectItem value="asset-issuance">Asset Tokenization Services</SelectItem>
                            <SelectItem value="platform-partnerships">Platform & Ecosystem Partnerships</SelectItem>
                            <SelectItem value="press-media">Press & Media Relations</SelectItem>
                            <SelectItem value="general-question">General Question</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Detailed Message</Label>
                  <Textarea id="message" placeholder="Provide a detailed description of your inquiry..." rows={5} />
                </div>
                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Submit Inquiry</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
