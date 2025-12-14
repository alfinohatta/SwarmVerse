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
          <Card className="transition-all duration-300 hover:shadow-2xl">
            <CardHeader className="text-center p-6">
              <CardTitle className="section-title !text-3xl">Initiate a Dialogue</CardTitle>
              <CardDescription className="section-subtitle !text-base !mt-2">
                Our team is ready to connect. Whether you're an institution looking to forge hyper-realistic digital assets or a journalist covering the spatial web, please direct your inquiry below.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="e.g. Ada Lovelace" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email</Label>
                    <Input id="email" type="email" placeholder="e.g. ada@analytical.engine" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="inquiry-type">Inquiry Topic</Label>
                     <Select>
                        <SelectTrigger id="inquiry-type">
                            <SelectValue placeholder="Select a topic..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="institutional-services">Institutional Onboarding</SelectItem>
                            <SelectItem value="asset-issuance">Hyper-Realistic Asset Forging</SelectItem>
                            <SelectItem value="platform-partnerships">Ecosystem & Protocol Partnerships</SelectItem>
                            <SelectItem value="press-media">Press & Media Inquiries</SelectItem>
                            <SelectItem value="general-question">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="Provide details about your project or question..." rows={5} />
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
